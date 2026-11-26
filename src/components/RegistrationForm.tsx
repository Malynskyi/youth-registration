
import { useState, type FormEvent } from "react";
import { eventContent, type Language } from "../config/event";
import "./RegistrationForm.css";

type RegistrationFormProps = {
    lang: Language;
};

type RegistrationData = {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    age: number;
    cityChurch: string;
    country: string;
};

const API_URL =
    import.meta.env.VITE_API_URL || "http://localhost:3001";

const errorMessages: Record<Language, string> = {
    de: "Die Anmeldung konnte nicht gespeichert werden. Bitte versuche es erneut.",
    en: "Registration could not be saved. Please try again.",
    ru: "Не удалось сохранить регистрацию. Попробуйте ещё раз.",
    uk: "Не вдалося зберегти реєстрацію. Спробуйте ще раз.",
};

const loadingMessages: Record<Language, string> = {
    de: "Wird gesendet...",
    en: "Submitting...",
    ru: "Отправляем...",
    uk: "Надсилаємо...",
};

function RegistrationForm({ lang }: RegistrationFormProps) {
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const content = eventContent[lang];

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (loading) return;

        const formData = new FormData(event.currentTarget);

        const registration: RegistrationData = {
            firstName: String(formData.get("firstName") ?? "").trim(),
            lastName: String(formData.get("lastName") ?? "").trim(),
            email: String(formData.get("email") ?? "").trim(),
            phone: String(formData.get("phone") ?? "").trim(),
            age: Number(formData.get("age")),
            cityChurch: String(formData.get("cityChurch") ?? "").trim(),
            country: "",
        };

        if (
            !registration.firstName ||
            !registration.lastName ||
            !registration.email ||
            !registration.cityChurch ||
            !Number.isInteger(registration.age) ||
            registration.age < 12 ||
            registration.age > 100
        ) {
            setError(errorMessages[lang]);
            return;
        }

        setLoading(true);
        setError("");

        try {
            const response = await fetch(`${API_URL}/api/registrations`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(registration),
            });

            if (!response.ok) {
                throw new Error(`HTTP error: ${response.status}`);
            }

            const result = await response.json();

            if (result.success !== true) {
                throw new Error("Registration not confirmed");
            }

            setSubmitted(true);
        } catch (err) {
            console.error("Registration error:", err);
            setError(errorMessages[lang]);
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className="registration" id="registration">
            <div className="registration__container">
                {submitted ? (
                    <div className="registration__success" role="status">
                        <h2>{content.successTitle}</h2>
                        <p>{content.successDescription}</p>

                        <button
                            type="button"
                            onClick={() => {
                                setSubmitted(false);
                                setError("");
                            }}
                        >
                            {content.backToForm}
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="registration__heading">
                            <span>{content.registrationEyebrow}</span>
                            <h2>{content.registrationTitle}</h2>
                            <p>{content.registrationDescription}</p>
                        </div>

                        <form
                            className="registration__form"
                            onSubmit={handleSubmit}
                        >
                            <div className="registration__row">
                                <label>
                                    {content.firstName}
                                    <input
                                        name="firstName"
                                        required
                                        maxLength={100}
                                        autoComplete="given-name"
                                        placeholder={content.firstNamePlaceholder}
                                    />
                                </label>

                                <label>
                                    {content.lastName}
                                    <input
                                        name="lastName"
                                        required
                                        maxLength={100}
                                        autoComplete="family-name"
                                        placeholder={content.lastNamePlaceholder}
                                    />
                                </label>
                            </div>

                            <label>
                                {content.email}
                                <input
                                    name="email"
                                    type="email"
                                    required
                                    maxLength={255}
                                    autoComplete="email"
                                    placeholder={content.emailPlaceholder}
                                />
                            </label>

                            <label>
                                {content.phone.replace("*", "").trim()}
                                <input
                                    name="phone"
                                    type="tel"
                                    maxLength={40}
                                    autoComplete="tel"
                                    placeholder={content.phonePlaceholder}
                                />
                            </label>

                            <div className="registration__row">
                                <label>
                                    {content.age}
                                    <input
                                        name="age"
                                        type="number"
                                        required
                                        min="12"
                                        max="100"
                                        step="1"
                                        placeholder={content.agePlaceholder}
                                    />
                                </label>

                                <label>
                                    {lang === "de"
                                        ? "Stadt und Gemeinde *"
                                        : lang === "en"
                                            ? "City and Church *"
                                            : lang === "uk"
                                                ? "Місто та церква *"
                                                : "Город и церковь *"}

                                    <input
                                        name="cityChurch"
                                        required
                                        minLength={3}
                                        maxLength={350}
                                        placeholder="Frankfurt — Gemeinde Hoffnung"
                                    />
                                </label>
                            </div>

                            {error && (
                                <p
                                    role="alert"
                                    aria-live="polite"
                                    style={{ color: "#ff8f8f" }}
                                >
                                    {error}
                                </p>
                            )}

                            <button
                                type="submit"
                                className="registration__submit"
                                disabled={loading}
                            >
                                {loading
                                    ? loadingMessages[lang]
                                    : content.submitButton}
                            </button>

                            <p className="registration__notice">
                                {content.formNotice}
                            </p>
                        </form>
                    </>
                )}
            </div>
        </section>
    );
}

export default RegistrationForm;
