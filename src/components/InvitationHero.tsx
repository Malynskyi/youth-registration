

import { event } from "../config/event";

import "./InvitationHero.css";

function InvitationHero() {
    return (
        <section className="invitation-hero">
            <div className="invitation-hero__inner">

                <div className="envelope" aria-hidden="true">
                    <div className="envelope__back" />

                    <div className="envelope__card">
                        <div className="envelope__card-icon">✦</div>
                        <span>{event.cardSubtitle}</span>
                        <h2>{event.cardTitle}</h2>
                        <div className="envelope__card-line" />
                    </div>

                    <div className="envelope__front" />
                    <div className="envelope__flap" />
                    <div className="envelope__seal">✦</div>
                </div>

                <div className="invitation-hero__text">
                    <p className="invitation-hero__eyebrow">
                        {event.eyebrow}
                    </p>

                    <h1>{event.title}</h1>

                    <p className="invitation-hero__description">
                        {event.description}
                    </p>

                    <a
                        className="invitation-hero__button"
                        href="#registration"
                    >
                        {event.registrationButton}
                        <span aria-hidden="true"> ↓</span>
                    </a>
                </div>
            </div>

            <div className="invitation-hero__scroll">
                SCROLL TO EXPLORE ↓
            </div>
        </section>
    );
}

export default InvitationHero;
