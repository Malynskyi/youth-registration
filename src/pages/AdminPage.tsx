
import {
    useCallback,
    useEffect,
    useState,
    type FormEvent,
} from "react";

import AdminDashboard from "../components/AdminDashboard";
import "./AdminPage.css";


const API_URL = import.meta.env.PROD
    ? ""
    : import.meta.env.VITE_API_URL || "http://localhost:3001";


type AuthStatus = "checking" | "guest" | "authenticated";

function AdminPage() {
    const [status, setStatus] = useState<AuthStatus>("checking");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Handle expired or invalid admin sessions
    const handleUnauthorized = useCallback(() => {
        setStatus("guest");
        setPassword("");
        setError("Your session has expired. Please sign in again.");
    }, []);

    // Check whether the admin is already authenticated
    useEffect(() => {
        const controller = new AbortController();

        async function checkSession() {
            try {
                const response = await fetch(`${API_URL}/api/admin/me`, {
                    method: "GET",
                    credentials: "include",
                    signal: controller.signal,
                });

                if (controller.signal.aborted) return;

                setStatus(
                    response.ok ? "authenticated" : "guest"
                );
            } catch {
                if (!controller.signal.aborted) {
                    setStatus("guest");
                }
            }
        }

        void checkSession();

        return () => controller.abort();
    }, []);

    // Admin login
    async function handleLogin(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (loading || !password.trim()) return;

        setLoading(true);
        setError("");

        try {
            const response = await fetch(`${API_URL}/api/admin/login`, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ password }),
            });

            if (!response.ok) {
                if (response.status === 429) {
                    throw new Error(
                        "Too many login attempts. Please try again later."
                    );
                }

                if (response.status === 401) {
                    throw new Error("Incorrect administrator password.");
                }

                if (response.status === 400) {
                    throw new Error("Invalid login request.");
                }

                throw new Error(
                    "Unable to sign in. Please try again."
                );
            }

            const data = await response.json();

            if (
                data.success !== true ||
                data.authenticated !== true
            ) {
                throw new Error("Authentication failed.");
            }

            setPassword("");
            setError("");
            setStatus("authenticated");

        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Connection error. Please try again."
            );
        } finally {
            setLoading(false);
        }
    }

    // Admin logout
    async function handleLogout(): Promise<void> {
        if (loading) return;

        setLoading(true);
        setError("");

        try {
            const response = await fetch(`${API_URL}/api/admin/logout`, {
                method: "POST",
                credentials: "include",
            });

            if (!response.ok) {
                if (response.status === 401) {
                    setStatus("guest");
                    setPassword("");
                    return;
                }

                throw new Error("Could not log out.");
            }

            setPassword("");
            setStatus("guest");
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Logout failed."
            );
        } finally {
            setLoading(false);
        }
    }

    // Checking session
    if (status === "checking") {
        return (
            <main className="admin-page">
                <div className="admin-card">
                    <div className="admin-logo">✦</div>

                    <span className="admin-eyebrow">
                        YOUTH ADMIN
                    </span>

                    <h1>Welcome</h1>

                    <p role="status">
                        Checking admin session...
                    </p>
                </div>
            </main>
        );
    }

    // Authenticated: display the real dashboard
    if (status === "authenticated") {
        return (
            <AdminDashboard
                onLogout={handleLogout}
                onUnauthorized={handleUnauthorized}
            />
        );
    }

    // Guest: display the login form
    return (
        <main className="admin-page">
            <div className="admin-card">
                <div className="admin-logo">✦</div>

                <span className="admin-eyebrow">
                    CHRISTMAS YOUTH GATHERING 2026
                </span>

                <h1>Admin Login</h1>

                <p>
                    Enter your administrator password to continue.
                </p>

                <form
                    onSubmit={handleLogin}
                    className="admin-form"
                >
                    <label htmlFor="admin-password">
                        Administrator Password
                    </label>

                    <input
                        id="admin-password"
                        type="password"
                        autoComplete="current-password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(event) =>
                            setPassword(event.target.value)
                        }
                        required
                        maxLength={200}
                        disabled={loading}
                    />

                    {error && (
                        <p
                            className="admin-error"
                            role="alert"
                        >
                            {error}
                        </p>
                    )}

                    <button
                        className="admin-button"
                        type="submit"
                        disabled={loading || !password.trim()}
                    >
                        {loading
                            ? "Signing in..."
                            : "Sign in →"}
                    </button>
                </form>

                <a href="/" className="admin-back">
                    ← Back to website
                </a>
            </div>
        </main>
    );
}

export default AdminPage;
