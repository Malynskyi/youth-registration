import { eventContent, type Language } from "../config/event";
import "./EventDetails.css";
import EventCountdown from "./EventCountdown";

type EventDetailsProps = {
    lang: Language;
};

function EventDetails({ lang }: EventDetailsProps) {
    const content = eventContent[lang];

    const details = [
        { icon: "📅", label: content.detailsDateLabel, value: content.date },
        { icon: "🕒", label: content.detailsTimeLabel, value: content.time },
        { icon: "💶", label: content.detailsPriceLabel, value: content.price },
        { icon: "📍", label: content.detailsLocationLabel, value: content.location },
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

                {details.length > 0 && (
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
                    </div>
                )}

                {content.address && (
                    <p className="event-details__address">
                        {content.address}
                    </p>
                )}

                <a className="event-details__button" href="#registration">
                    {content.registrationButton}
                    <span aria-hidden="true"> ↓</span>
                </a>
            </div>
        </section>
    );
}

export default EventDetails;