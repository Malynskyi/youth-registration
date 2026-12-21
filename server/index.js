
import "dotenv/config";
import express from "express";
import pg from "pg";
import cors from "cors";
import { z } from "zod";
import bcrypt from "bcryptjs";
import cookieParser from "cookie-parser";
import { rateLimit } from "express-rate-limit";
import { randomBytes, createHash } from "node:crypto";

const { Pool } = pg;
const app = express();

const PORT = Number(process.env.PORT || 3001);
const isProduction = process.env.NODE_ENV === "production";

app.set("trust proxy", 1);
app.disable("x-powered-by");

// ====================================
// ENVIRONMENT VARIABLES
// ====================================

if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is missing");
}

if (!process.env.ADMIN_PASSWORD_HASH) {
    throw new Error("ADMIN_PASSWORD_HASH is missing");
}

if (
    !process.env.SESSION_SECRET ||
    process.env.SESSION_SECRET.length < 32
) {
    throw new Error(
        "SESSION_SECRET must be at least 32 characters"
    );
}

// ====================================
// REGISTRATION SETTINGS
// ====================================

// Set REGISTRATION_OPEN=true to allow registrations.
// Any other value closes registrations.

const REGISTRATION_OPEN =
    process.env.REGISTRATION_OPEN === "true";

// ====================================
// CORS CONFIGURATION
// ====================================

const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174",
    process.env.FRONTEND_URL,
].filter(Boolean);

app.use(
    cors({
        origin: allowedOrigins,
        credentials: true,
    })
);

app.use(express.json({ limit: "20kb" }));
app.use(cookieParser());

// ====================================
// DATABASE CONNECTION
// ====================================

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 5,
    connectionTimeoutMillis: 10000,
});

// ====================================
// HEALTH CHECK
// ====================================

app.get("/api/health", async (req, res) => {
    try {
        await pool.query("SELECT 1");

        return res.json({
            status: "ok",
            database: "connected",
        });
    } catch (error) {
        console.error(
            "Database connection failed:",
            error.code
        );

        return res.status(503).json({
            status: "error",
            database: "disconnected",
        });
    }
});

// ====================================
// REGISTRATION STATUS
// ====================================

app.get("/api/registration-status", (req, res) => {
    res.set("Cache-Control", "no-store");

    return res.json({
        success: true,
        registrationOpen: REGISTRATION_OPEN,
    });
});

// ====================================
// PUBLIC REGISTRATION
// ====================================

const registrationSchema = z
    .object({
        firstName: z.string().trim().min(1).max(100),
        lastName: z.string().trim().min(1).max(100),
        email: z.email().max(255),
        phone: z.string().trim().max(40).default(""),
        age: z.number().int().min(12).max(100),
        cityChurch: z.string().trim().min(3).max(350),
        country: z.string().trim().max(150).default(""),
    })
    .strict();

app.post("/api/registrations", async (req, res) => {

    // ====================================
    // REGISTRATION CLOSED
    // ====================================

    if (!REGISTRATION_OPEN) {
        return res.status(403).json({
            success: false,
            error: "REGISTRATION_CLOSED",
            message: "Registration is closed.",
        });
    }

    // ====================================
    // VALIDATE REGISTRATION
    // ====================================

    const result = registrationSchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            success: false,
            error: "Invalid registration data",
        });
    }

    const data = result.data;

    try {
        const saved = await pool.query(
            `INSERT INTO registrations (
                first_name,
                last_name,
                email,
                phone,
                age,
                city_church,
                country
            )
            VALUES ($1, $2, $3, $4, $5, $6, $7)
            RETURNING id`,
            [
                data.firstName,
                data.lastName,
                data.email.toLowerCase(),
                data.phone,
                data.age,
                data.cityChurch,
                data.country,
            ]
        );

        return res.status(201).json({
            success: true,
            registrationId: saved.rows[0].id,
        });

    } catch (error) {
        if (
            error.code === "23505" &&
            error.constraint === "registrations_unique_email"
        ) {
            return res.status(409).json({
                success: false,
                error: "ALREADY_REGISTERED",
            });
        }

        console.error(
            "Registration database error:",
            error.code
        );

        return res.status(500).json({
            success: false,
            error: "Registration could not be saved",
        });
    }
});

// ====================================
// ADMIN SECURITY
// ====================================

const SESSION_COOKIE = "youth_admin_session";
const SESSION_DURATION = 8 * 60 * 60 * 1000;

const cookieOptions = {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    path: "/api/admin",
};

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: {
        success: false,
        error: "TOO_MANY_ATTEMPTS",
    },
});

const loginSchema = z
    .object({
        password: z.string().min(1).max(200),
    })
    .strict();

// ====================================
// TRUSTED ORIGIN
// ====================================

function requireTrustedOrigin(req, res, next) {
    const origin = req.get("Origin");

    if (!origin || !allowedOrigins.includes(origin)) {
        return res.status(403).json({
            success: false,
            error: "FORBIDDEN_ORIGIN",
        });
    }

    next();
}

// ====================================
// SESSION HELPERS
// ====================================

function generateSessionToken() {
    return randomBytes(32).toString("hex");
}

function hashSessionToken(token) {
    return createHash("sha256")
        .update(token)
        .digest("hex");
}

// Prevent caching sensitive admin responses

app.use("/api/admin", (req, res, next) => {
    res.set("Cache-Control", "no-store");
    next();
});

// ====================================
// ADMIN SESSION MIDDLEWARE
// ====================================

async function requireAdmin(req, res, next) {
    const token = req.cookies?.[SESSION_COOKIE];

    if (
        typeof token !== "string" ||
        !/^[a-f0-9]{64}$/.test(token)
    ) {
        return res.status(401).json({
            success: false,
            error: "UNAUTHORIZED",
        });
    }

    const tokenHash = hashSessionToken(token);

    try {
        const result = await pool.query(
            `SELECT id, expires_at
             FROM admin_sessions
             WHERE token_hash = $1
               AND expires_at > NOW()
             LIMIT 1`,
            [tokenHash]
        );

        if (result.rowCount === 0) {
            res.clearCookie(
                SESSION_COOKIE,
                cookieOptions
            );

            return res.status(401).json({
                success: false,
                error: "SESSION_EXPIRED",
            });
        }

        req.adminSession = {
            id: result.rows[0].id,
            tokenHash,
        };

        next();

    } catch (error) {
        console.error(
            "Admin session validation error:",
            error.code
        );

        return res.status(503).json({
            success: false,
            error: "SESSION_CHECK_FAILED",
        });
    }
}

// ====================================
// ADMIN LOGIN
// ====================================

app.post(
    "/api/admin/login",
    requireTrustedOrigin,
    loginLimiter,
    async (req, res) => {
        const result = loginSchema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                success: false,
                error: "INVALID_REQUEST",
            });
        }

        try {
            const isValid = await bcrypt.compare(
                result.data.password,
                process.env.ADMIN_PASSWORD_HASH
            );

            if (!isValid) {
                return res.status(401).json({
                    success: false,
                    error: "INVALID_PASSWORD",
                });
            }

            // Delete expired sessions

            await pool.query(
                `DELETE FROM admin_sessions
                 WHERE expires_at <= NOW()`
            );

            // Revoke previous browser session

            const previousToken =
                req.cookies?.[SESSION_COOKIE];

            if (
                typeof previousToken === "string" &&
                /^[a-f0-9]{64}$/.test(previousToken)
            ) {
                await pool.query(
                    `DELETE FROM admin_sessions
                     WHERE token_hash = $1`,
                    [hashSessionToken(previousToken)]
                );
            }

            // Create new session

            const token = generateSessionToken();
            const tokenHash = hashSessionToken(token);

            const expiresAt = new Date(
                Date.now() + SESSION_DURATION
            );

            await pool.query(
                `INSERT INTO admin_sessions (
                    token_hash,
                    expires_at
                )
                VALUES ($1, $2)`,
                [tokenHash, expiresAt]
            );

            res.cookie(SESSION_COOKIE, token, {
                ...cookieOptions,
                maxAge: SESSION_DURATION,
            });

            return res.json({
                success: true,
                authenticated: true,
            });

        } catch (error) {
            console.error(
                "Admin login error:",
                error.code || error.message
            );

            return res.status(500).json({
                success: false,
                error: "LOGIN_FAILED",
            });
        }
    }
);

// ====================================
// ADMIN SESSION CHECK
// ====================================

app.get(
    "/api/admin/me",
    requireAdmin,
    (req, res) => {
        return res.json({
            success: true,
            authenticated: true,
        });
    }
);

// ====================================
// ADMIN LOGOUT
// ====================================

app.post(
    "/api/admin/logout",
    requireTrustedOrigin,
    requireAdmin,
    async (req, res) => {
        try {
            await pool.query(
                `DELETE FROM admin_sessions
                 WHERE token_hash = $1`,
                [req.adminSession.tokenHash]
            );

            res.clearCookie(
                SESSION_COOKIE,
                cookieOptions
            );

            return res.json({
                success: true,
                authenticated: false,
            });

        } catch (error) {
            console.error(
                "Admin logout error:",
                error.code
            );

            return res.status(500).json({
                success: false,
                error: "LOGOUT_FAILED",
            });
        }
    }
);

// ====================================
// ADMIN REGISTRATIONS
// ====================================

app.get(
    "/api/admin/registrations",
    requireAdmin,
    async (req, res) => {
        try {
            const result = await pool.query(`
                SELECT
                    id,
                    first_name,
                    last_name,
                    email,
                    phone,
                    age,
                    city_church,
                    country,
                    created_at
                FROM registrations
                ORDER BY created_at DESC, id DESC
            `);

            return res.json({
                success: true,
                registrations: result.rows,
            });

        } catch (error) {
            console.error(
                "Admin registrations error:",
                error.code
            );

            return res.status(500).json({
                success: false,
                error: "Could not load registrations",
            });
        }
    }
);

// ====================================
// ADMIN STATISTICS
// ====================================

app.get(
    "/api/admin/stats",
    requireAdmin,
    async (req, res) => {
        try {
            const result = await pool.query(`
                SELECT
                    COUNT(*)::int AS total,
                    COUNT(*) FILTER (
                        WHERE age BETWEEN 12 AND 17
                    )::int AS under_18,
                    COUNT(*) FILTER (
                        WHERE age BETWEEN 18 AND 25
                    )::int AS age_18_25,
                    COUNT(*) FILTER (
                        WHERE age >= 26
                    )::int AS age_26_plus
                FROM registrations
            `);

            return res.json({
                success: true,
                stats: result.rows[0],
            });

        } catch (error) {
            console.error(
                "Admin stats error:",
                error.code
            );

            return res.status(500).json({
                success: false,
                error: "Could not load statistics",
            });
        }
    }
);

// ====================================
// DELETE REGISTRATION - ADMIN ONLY
// ====================================

app.delete(
    "/api/admin/registrations/:id",
    requireTrustedOrigin,
    requireAdmin,
    async (req, res) => {
        const { id } = req.params;

        if (
            !/^[1-9]\d*$/.test(id) ||
            BigInt(id) > 9223372036854775807n
        ) {
            return res.status(400).json({
                success: false,
                error: "INVALID_REGISTRATION_ID",
            });
        }

        try {
            const result = await pool.query(
                `DELETE FROM registrations
                 WHERE id = $1
                 RETURNING id`,
                [id]
            );

            if (result.rowCount === 0) {
                return res.status(404).json({
                    success: false,
                    error: "REGISTRATION_NOT_FOUND",
                });
            }

            return res.json({
                success: true,
                deletedId: result.rows[0].id,
            });

        } catch (error) {
            console.error(
                "Admin delete error:",
                error.code
            );

            return res.status(500).json({
                success: false,
                error: "DELETE_FAILED",
            });
        }
    }
);

// ====================================
// START SERVER
// ====================================

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
    console.log(
        `Registration status: ${REGISTRATION_OPEN ? "OPEN" : "CLOSED"
        }`
    );
});
