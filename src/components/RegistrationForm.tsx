
import {
    useEffect,
    useRef,
    useState,
    type FormEvent,
} from "react";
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

type FieldName =
    | "firstName"
    | "lastName"
    | "email"
    | "phone"
    | "age"
    | "cityChurch";

type FormErrors = Partial<Record<FieldName, string>>;

const API_URL =
    import.meta.env.VITE_API_URL || "http://localhost:3001";

const messages = {
    de: {
        required: "Bitte fülle dieses Feld aus.",
        email: "Bitte gib eine gültige E-Mail-Adresse ein.",
        age: "Bitte gib ein Alter zwischen 12 und 100 ein.",
        cityChurch: "Bitte gib deine Stadt und Gemeinde an.",
        maxLength: "Die Eingabe ist zu lang.",
        error: "Die Anmeldung konnte nicht gespeichert werden. Bitte versuche es erneut.",
        loading: "Anmeldung wird gesendet...",
    },
    en: {
        required: "Please fill out this field.",
        email: "Please enter a valid email address.",
        age: "Please enter an age between 12 and 100.",
        cityChurch: "Please enter your city and church.",
        maxLength: "Your entry is too long.",
        error: "Registration failed. Please try again.",
        loading: "Submitting registration...",
    },
    ru: {
        required: "Пожалуйста, заполните это поле.",
        email: "Введите корректный адрес электронной почты.",
        age: "Укажите возраст от 12 до 100 лет.",
        cityChurch: "Укажите ваш город и церковь.",
        maxLength: "Слишком длинное значение.",
        error: "Не удалось сохранить регистрацию. Попробуйте ещё раз.",
        loading: "Отправляем регистрацию...",
    },
    uk: {
        required: "Будь ласка, заповніть це поле.",
        email: "Введіть правильну адресу електронної пошти.",
        age: "Вкажіть вік від 12 до 100 років.",
        cityChurch: "Вкажіть ваше місто та церкву.",
        maxLength: "Значення занадто довге.",
        error: "Не вдалося зберегти реєстрацію. Спробуйте ще раз.",
        loading: "Надсилаємо реєстрацію...",
    },
};

const duplicateMessages: Record<Language, string> = {
    de: "Du bist bereits angemeldet! Mit dieser E-Mail-Adresse wurde bereits eine Anmeldung erstellt.",
    en: "You are already registered! This email address has already been used for registration.",
    ru: "Ты уже зарегистрирован! Этот адрес электронной почты уже использовался для регистрации.",
    uk: "Ти вже зареєстрований! Цю електронну адресу вже використано для реєстрації.",
};

function RegistrationForm({ lang }: RegistrationFormProps) {
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [errors, setErrors] = useState<FormErrors>({});

    const successRef = useRef<HTMLDivElement>(null);

    const content = eventContent[lang];
    const t = messages[lang];

    // Scroll to success message after registration
    useEffect(() => {
        if (submitted) {
            successRef.current?.scrollIntoView({
                behavior: "smooth",
                block: "center",
            });
        }
    }, [submitted]);

    function clearFieldError(field: FieldName) {
        setErrors((previous) => {
            if (!previous[field]) return previous;

            const updated = { ...previous };
            delete updated[field];
            return updated;
        });
    }

    function validateForm(
        form: HTMLFormElement,
        registration: RegistrationData
    ): FormErrors {
        const nextErrors: FormErrors = {};

        if (!registration.firstName) {
            nextErrors.firstName = t.required;
        }

        if (!registration.lastName) {
            nextErrors.lastName = t.required;
        }

        const emailInput = form.elements.namedItem(
            "email"
        ) as HTMLInputElement | null;

        if (!registration.email) {
            nextErrors.email = t.required;
        } else if (emailInput?.validity.typeMismatch) {
            nextErrors.email = t.email;
        }

        if (
            !Number.isInteger(registration.age) ||
            registration.age < 12 ||
            registration.age > 100
        ) {
            nextErrors.age = t.age;
        }

        if (!registration.cityChurch) {
            nextErrors.cityChurch = t.cityChurch;
        } else if (registration.cityChurch.length < 3) {
            nextErrors.cityChurch = t.cityChurch;
        }

        const limits: Partial<Record<FieldName, number>> = {
            firstName: 100,
            lastName: 100,
            email: 255,
            phone: 40,
            cityChurch: 350,
        };

        const fields = [
            "firstName",
            "lastName",
            "email",
            "phone",
            "cityChurch",
        ] as const;

        for (const field of fields) {
            if (registration[field].length > (limits[field] ?? Infinity)) {
                nextErrors[field] = t.maxLength;
            }
        }

        return nextErrors;
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (loading) return;

        const form = event.currentTarget;
        const formData = new FormData(form);

        const registration: RegistrationData = {
            firstName: String(formData.get("firstName") ?? "").trim(),
            lastName: String(formData.get("lastName") ?? "").trim(),
            email: String(formData.get("email") ?? "").trim(),
            phone: String(formData.get("phone") ?? "").trim(),
            age: Number(formData.get("age")),
            cityChurch: String(formData.get("cityChurch") ?? "").trim(),
            country: "",
        };

        const nextErrors = validateForm(form, registration);

        setErrors(nextErrors);
        setError("");

        const firstInvalid = Object.keys(nextErrors)[0] as
            | FieldName
            | undefined;

        if (firstInvalid) {
            const input = form.elements.namedItem(
                firstInvalid
            ) as HTMLInputElement | null;

            input?.focus();
            input?.scrollIntoView({
                behavior: "smooth",
                block: "center",
            });

            return;
        }

        setLoading(true);

        try {
            const response = await fetch(
                `${API_URL}/api/registrations`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(registration),
                }
            );

            if (response.status === 409) {
                const result = await response.json();

                if (result.error === "ALREADY_REGISTERED") {
                    setError(duplicateMessages[lang]);
                    return;
                }
            }

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            const result = await response.json();

            if (result.success !== true) {
                throw new Error("Registration not confirmed");
            }

            setSubmitted(true);
        } catch (err) {
            console.error("Registration error:", err);
            setError(t.error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className="registration" id="registration">
            <div className="registration__container">
                {submitted ? (
                    <div
                        ref={successRef}
                        className="registration__success"
                        role="status"
                        aria-live="polite"
                    >
                        <div className="registration__success-icon">
                            ✓
                        </div>

                        <h2>{content.successTitle}</h2>
                        <p>{content.successDescription}</p>

                        <button
                            type="button"
                            onClick={() => {
                                setSubmitted(false);
                                setError("");
                                setErrors({});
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
                            noValidate
                            aria-busy={loading}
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
                                        aria-invalid={Boolean(errors.firstName)}
                                        onInput={() => clearFieldError("firstName")}
                                    />
                                    {errors.firstName && (
                                        <span className="registration__field-error">
                                            {errors.firstName}
                                        </span>
                                    )}
                                </label>

                                <label>
                                    {content.lastName}
                                    <input
                                        name="lastName"
                                        required
                                        maxLength={100}
                                        autoComplete="family-name"
                                        placeholder={content.lastNamePlaceholder}
                                        aria-invalid={Boolean(errors.lastName)}
                                        onInput={() => clearFieldError("lastName")}
                                    />
                                    {errors.lastName && (
                                        <span className="registration__field-error">
                                            {errors.lastName}
                                        </span>
                                    )}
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
                                    aria-invalid={Boolean(errors.email)}
                                    onInput={() => clearFieldError("email")}
                                />
                                {errors.email && (
                                    <span className="registration__field-error">
                                        {errors.email}
                                    </span>
                                )}
                            </label>

                            <label>
                                {content.phone.replace("*", "").trim()}
                                <input
                                    name="phone"
                                    type="tel"
                                    maxLength={40}
                                    autoComplete="tel"
                                    placeholder={content.phonePlaceholder}
                                    aria-invalid={Boolean(errors.phone)}
                                    onInput={() => clearFieldError("phone")}
                                />
                                {errors.phone && (
                                    <span className="registration__field-error">
                                        {errors.phone}
                                    </span>
                                )}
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
                                        aria-invalid={Boolean(errors.age)}
                                        onInput={() => clearFieldError("age")}
                                    />
                                    {errors.age && (
                                        <span className="registration__field-error">
                                            {errors.age}
                                        </span>
                                    )}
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
                                        aria-invalid={Boolean(errors.cityChurch)}
                                        onInput={() => clearFieldError("cityChurch")}
                                    />

                                    {errors.cityChurch && (
                                        <span className="registration__field-error">
                                            {errors.cityChurch}
                                        </span>
                                    )}
                                </label>
                            </div>

                            {error && (
                                <p
                                    className="registration__server-error"
                                    role="alert"
                                >
                                    {error}
                                </p>
                            )}

                            <button
                                type="submit"
                                className="registration__submit"
                                disabled={loading}
                            >
                                {loading ? t.loading : content.submitButton}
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