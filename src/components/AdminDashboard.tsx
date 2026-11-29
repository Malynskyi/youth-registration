
import { useCallback, useEffect, useMemo, useState } from "react";
import "./AdminDashboard.css";


const API_URL = import.meta.env.PROD
    ? ""
    : import.meta.env.VITE_API_URL || "http://localhost:3001";


type Stats = {
    total: number;
    under_18: number;
    age_18_25: number;
    age_26_plus: number;
};

type Participant = {
    id: string;
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    age: number;
    city_church: string | null;
    country: string;
    created_at: string;
};

type Props = {
    onLogout: () => Promise<void>;
    onUnauthorized: () => void;
};

function AdminDashboard({ onLogout, onUnauthorized }: Props) {
    const [stats, setStats] = useState<Stats | null>(null);
    const [participants, setParticipants] = useState<Participant[]>([]);

    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [loggingOut, setLoggingOut] = useState(false);
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const [deleteTarget, setDeleteTarget] = useState<Participant | null>(null);

    const [refreshKey, setRefreshKey] = useState(0);

    const refreshDashboard = useCallback(() => {
        setRefreshKey((previous) => previous + 1);
    }, []);

    // Load protected data
    useEffect(() => {
        const controller = new AbortController();

        async function loadDashboard() {
            setLoading(true);
            setError("");

            try {
                const options = {
                    credentials: "include" as const,
                    signal: controller.signal,
                };

                const [statsResponse, participantsResponse] =
                    await Promise.all([
                        fetch(`${API_URL}/api/admin/stats`, options),
                        fetch(`${API_URL}/api/admin/registrations`, options),
                    ]);

                if (controller.signal.aborted) return;

                if (
                    statsResponse.status === 401 ||
                    participantsResponse.status === 401
                ) {
                    onUnauthorized();
                    return;
                }

                if (!statsResponse.ok || !participantsResponse.ok) {
                    throw new Error("Could not load dashboard.");
                }

                const statsData = await statsResponse.json();
                const participantsData = await participantsResponse.json();

                if (
                    statsData.success !== true ||
                    participantsData.success !== true ||
                    !Array.isArray(participantsData.registrations)
                ) {
                    throw new Error("Invalid server response.");
                }

                if (!controller.signal.aborted) {
                    setStats(statsData.stats);
                    setParticipants(participantsData.registrations);
                }
            } catch (err) {
                if (!controller.signal.aborted) {
                    setError(
                        err instanceof Error
                            ? err.message
                            : "Connection error."
                    );
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        void loadDashboard();

        return () => controller.abort();
    }, [onUnauthorized, refreshKey]);

    // Search
    const filteredParticipants = useMemo(() => {
        const query = search.trim().toLowerCase();

        if (!query) return participants;

        return participants.filter((person) => {
            const searchable = [
                person.first_name,
                person.last_name,
                person.email,
                person.phone ?? "",
                person.city_church ?? "",
                person.country ?? "",
            ]
                .join(" ")
                .toLowerCase();

            return searchable.includes(query);
        });
    }, [participants, search]);

    // Delete registration
    async function confirmDelete() {
        if (!deleteTarget || deletingId) return;

        const id = deleteTarget.id;
        setDeletingId(id);
        setError("");

        try {
            const response = await fetch(
                `${API_URL}/api/admin/registrations/${encodeURIComponent(id)}`,
                {
                    method: "DELETE",
                    credentials: "include",
                }
            );

            if (response.status === 401) {
                setDeleteTarget(null);
                onUnauthorized();
                return;
            }

            if (!response.ok) {
                throw new Error(
                    response.status === 403
                        ? "Delete request was blocked."
                        : response.status === 404
                            ? "Registration no longer exists."
                            : "Could not delete registration."
                );
            }

            const result = await response.json();

            if (result.success !== true) {
                throw new Error("Delete was not confirmed.");
            }

            setDeleteTarget(null);

            // Reload participants and statistics from Neon
            refreshDashboard();
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Delete failed."
            );
        } finally {
            setDeletingId(null);
        }
    }

    async function logout() {
        setLoggingOut(true);

        try {
            await onLogout();
        } finally {
            setLoggingOut(false);
        }
    }

    const cards = [
        {
            label: "Total registrations",
            value: stats?.total ?? "—",
            icon: "👥",
        },
        {
            label: "Under 18",
            value: stats?.under_18 ?? "—",
            icon: "🎄",
        },
        {
            label: "Age 18–25",
            value: stats?.age_18_25 ?? "—",
            icon: "🎓",
        },
        {
            label: "Age 26+",
            value: stats?.age_26_plus ?? "—",
            icon: "✨",
        },
    ];

    return (
        <main className="dashboard">
            <header className="dashboard__header">
                <div>
                    <span className="dashboard__eyebrow">
                        CHRISTMAS YOUTH 2026
                    </span>

                    <h1>Admin Dashboard</h1>
                    <p>Registration overview and participants</p>
                </div>

                <button
                    type="button"
                    className="dashboard__logout"
                    onClick={logout}
                    disabled={loggingOut}
                >
                    {loggingOut ? "Logging out..." : "Log out"}
                </button>
            </header>

            {error && (
                <p className="dashboard__error" role="alert">
                    {error}
                </p>
            )}

            {loading && (
                <p role="status" className="dashboard__loading">
                    Loading dashboard...
                </p>
            )}

            {stats && (
                <>
                    <section
                        className="dashboard__stats"
                        aria-label="Registration statistics"
                    >
                        {cards.map((card) => (
                            <article
                                className="dashboard__stat"
                                key={card.label}
                            >
                                <span className="dashboard__stat-icon">
                                    {card.icon}
                                </span>

                                <p>{card.label}</p>
                                <strong>{card.value}</strong>
                            </article>
                        ))}
                    </section>

                    <section className="dashboard__participants">
                        <div className="dashboard__participants-header">
                            <div>
                                <h2>Participants</h2>
                                <p>
                                    {filteredParticipants.length} of{" "}
                                    {participants.length} registrations
                                </p>
                            </div>

                            <input
                                type="search"
                                placeholder="Search name, email, city..."
                                aria-label="Search participants"
                                value={search}
                                onChange={(event) =>
                                    setSearch(event.target.value)
                                }
                            />
                        </div>

                        <div className="dashboard__table-scroll">
                            <table className="dashboard__table">
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Age</th>
                                        <th>City / Church</th>
                                        <th>Registered</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {filteredParticipants.map((person) => (
                                        <tr key={person.id}>
                                            <td>
                                                <strong>
                                                    {person.first_name}{" "}
                                                    {person.last_name}
                                                </strong>
                                            </td>

                                            <td>{person.email}</td>

                                            <td>{person.age}</td>

                                            <td>
                                                {person.city_church || "—"}
                                            </td>

                                            <td>
                                                {new Date(
                                                    person.created_at
                                                ).toLocaleDateString("de-DE")}
                                            </td>

                                            <td>
                                                <button
                                                    type="button"
                                                    className="dashboard__delete"
                                                    onClick={() =>
                                                        setDeleteTarget(person)
                                                    }
                                                    disabled={
                                                        deletingId !== null || loading
                                                    }
                                                    aria-label={`Delete registration of ${person.first_name} ${person.last_name}`}
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>

                            {filteredParticipants.length === 0 && (
                                <p className="dashboard__empty">
                                    No participants found.
                                </p>
                            )}
                        </div>
                    </section>
                </>
            )}

            {/* Delete confirmation dialog */}
            {deleteTarget && (
                <div
                    className="dashboard__modal-overlay"
                    onMouseDown={(event) => {
                        if (
                            event.target === event.currentTarget &&
                            !deletingId
                        ) {
                            setDeleteTarget(null);
                        }
                    }}
                >
                    <div
                        className="dashboard__modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="delete-title"
                        aria-describedby="delete-description"
                    >
                        <div className="dashboard__modal-icon">
                            🗑️
                        </div>

                        <h2 id="delete-title">
                            Delete registration?
                        </h2>

                        <p id="delete-description">
                            Are you sure you want to delete the
                            registration of:
                        </p>

                        <strong className="dashboard__modal-name">
                            {deleteTarget.first_name}{" "}
                            {deleteTarget.last_name}
                        </strong>

                        <p className="dashboard__modal-warning">
                            This action cannot be undone.
                        </p>

                        <div className="dashboard__modal-actions">
                            <button
                                type="button"
                                className="dashboard__cancel"
                                onClick={() =>
                                    setDeleteTarget(null)
                                }
                                disabled={deletingId !== null}
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                className="dashboard__confirm-delete"
                                onClick={confirmDelete}
                                disabled={deletingId !== null}
                            >
                                {deletingId
                                    ? "Deleting..."
                                    : "Yes, delete"}
                            </button>
                        </div>

                        {error && (
                            <p
                                className="dashboard__error"
                                role="alert"
                            >
                                {error}
                            </p>
                        )}
                    </div>
                </div>
            )}
        </main>
    );
}

export default AdminDashboard;
