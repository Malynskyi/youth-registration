
import { eventContent, type Language } from "../config/event";
import "./EventDetails.css";
import EventCountdown from "./EventCountdown";

type EventDetailsProps = {
    lang: Language;
};

const GOOGLE_MAPS_URL =
    "https://www.google.com/maps/search/?api=1&query=Fohlenweide%201%2C%2036145%20Hofbieber%2C%20Germany";

function EventDetails({ lang }: EventDetailsProps) {
    const content = eventContent[lang];

    const details = [
        {
            icon: "📅",
            label: content.detailsDateLabel,
            value: content.date,
        },
        {
            icon: "🕒",
            label: content.detailsTimeLabel,
            value: content.time,
        },
        {
            icon: "💶",
            label: content.detailsPriceLabel,
            value: content.price,
        },
    ].filter((detail) => detail.value.trim() !== "");

    return (
        <section className="event-details" id="event-details">
            <div className="event-details__container">
                <div className="event-details__heading">
                    <span className="event-details__eyebrow">
                        {content.aboutEyebrow}
                    </span>

                    <h2>{content.aboutTitle}</h2>
                    <p>{content.aboutDescription}</p>

                    <EventCountdown lang={lang} />
                </div>

                <div className="event-details__grid">
                    {details.map((detail) => (
                        <article
                            className="event-details__card"
                            key={detail.label}
                        >
                            <span className="event-details__icon">
                                {detail.icon}
                            </span>

                            <span className="event-details__label">
                                {detail.label}
                            </span>

                            <strong>{detail.value}</strong>
                        </article>
                    ))}

                    <a
                        className="event-details__card event-details__card--location"
                        href={GOOGLE_MAPS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${content.detailsLocationLabel}: ${content.location}, ${content.address}. Google Maps`}
                    >
                        <span className="event-details__icon">
                            📍
                        </span>

                        <span className="event-details__label">
                            {content.detailsLocationLabel}
                        </span>

                        <strong>{content.location}</strong>

                        <span className="event-details__location-address">
                            {content.address}
                        </span>

                        <span className="event-details__location-action">
                            {lang === "de"
                                ? "In Google Maps öffnen ↗"
                                : lang === "en"
                                    ? "Open in Google Maps ↗"
                                    : lang === "uk"
                                        ? "Відкрити в Google Maps ↗"
                                        : "Открыть в Google Maps ↗"}
                        </span>
                    </a>
                </div>

                <a
                    className="event-details__button"
                    href="#registration"
                >
                    {content.registrationButton}
                    <span aria-hidden="true"> ↓</span>
                </a>
            </div>
        </section>
    );
}

export default EventDetails;
