import { eventContent, type Language } from "../config/event";
import "./InvitationHero.css";

type InvitationHeroProps = {
    lang: Language;
};

function InvitationHero({ lang }: InvitationHeroProps) {
    const content = eventContent[lang];

    return (
        <section className="invitation-hero">
            <div className="invitation-hero__inner">
                <div className="envelope" aria-hidden="true">
                    <div className="envelope__back" />

                    <div className="envelope__card">
                        <div className="envelope__card-icon">✦</div>
                        <span>{content.cardSubtitle}</span>
                        <h2>{content.cardTitle}</h2>
                        <div className="envelope__card-line" />
                    </div>

                    <div className="envelope__front" />
                    <div className="envelope__flap" />
                    <div className="envelope__seal">✦</div>
                </div>

                <div className="invitation-hero__text">
                    <p className="invitation-hero__eyebrow">
                        {content.eyebrow}
                    </p>

                    <h1>{content.title}</h1>

                    <p className="invitation-hero__description">
                        {content.description}
                    </p>

                    <a
                        className="invitation-hero__button"
                        href="#registration"
                    >
                        {content.registrationButton}
                        <span aria-hidden="true"> ↓</span>
                    </a>
                </div>
            </div>

            <div className="invitation-hero__scroll">
                {content.scrollText}
            </div>
        </section>
    );
}

export default InvitationHero;