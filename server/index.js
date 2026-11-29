
import "dotenv/config";
import express from "express";
import pg from "pg";
import cors from "cors";
import { z } from "zod";

const { Pool } = pg;
const app = express();

const PORT = Number(process.env.PORT || 3001);

// CORS configuration
const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174",
    process.env.FRONTEND_URL,
].filter(Boolean);

app.use(cors({
    origin: allowedOrigins,
}));

app.use(express.json({ limit: "20kb" }));

// PostgreSQL connection
if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is missing");
}

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 5,
    connectionTimeoutMillis: 10000,
});

// Health check
app.get("/api/health", async (req, res) => {
    try {
        await pool.query("SELECT 1");

        return res.json({
            status: "ok",
            database: "connected",
        });
    } catch (error) {
        console.error("Database connection failed:", error.code);

        return res.status(503).json({
            status: "error",
            database: "disconnected",
        });
    }
});

// Registration validation
const registrationSchema = z.object({
    firstName: z.string().trim().min(1).max(100),
    lastName: z.string().trim().min(1).max(100),
    email: z.email().max(255),
    phone: z.string().trim().max(40).default(""),
    age: z.number().int().min(12).max(100),
    cityChurch: z.string().trim().min(3).max(350),
    country: z.string().trim().max(150).default(""),
}).strict();

// Create registration
app.post("/api/registrations", async (req, res) => {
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

        // Duplicate email
        if (
            error.code === "23505" &&
            error.constraint === "registrations_unique_email"
        ) {
            return res.status(409).json({
                success: false,
                error: "ALREADY_REGISTERED",
            });
        }

        // Other database errors

        console.error("Registration database error:", {
            code: error.code,
            constraint: error.constraint,
            message: error.message,
        });

        return res.status(500).json({
            success: false,
            error: "Registration could not be saved",
        });
    }
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
