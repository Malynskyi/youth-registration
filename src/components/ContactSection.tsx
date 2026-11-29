
import type { Language } from "../config/event";
import "./ContactSection.css";

type ContactSectionProps = {
    lang: Language;
};

const contactContent = {
    de: {
        eyebrow: "KONTAKT & INFORMATIONEN",
        title: "Wir freuen uns auf dich.",
        description:
            "Bei Fragen zum Teilnahmebeitrag kannst du dich an Bruder Mykola wenden.",
        person: "Bruder Mykola",
        role: "Ansprechpartner für den Teilnahmebeitrag",
        priceLabel: "Teilnahmebeitrag",
        deadlineLabel: "Bitte bezahlen bis",
        paymentInfo:
            "Der Beitrag deckt die Raummiete und Verpflegung.",
        closing: "Gottes Segen!",
        call: "Anrufen",
        whatsapp: "WhatsApp schreiben",
    },
    en: {
        eyebrow: "CONTACT & INFORMATION",
        title: "We look forward to seeing you.",
        description:
            "For questions about the participation fee, please contact Brother Mykola.",
        person: "Brother Mykola",
        role: "Participation fee coordinator",
        priceLabel: "Participation fee",
        deadlineLabel: "Please pay by",
        paymentInfo:
            "The contribution helps cover venue rental and food.",
        closing: "God bless you!",
        call: "Call",
        whatsapp: "Message on WhatsApp",
    },
    ru: {
        eyebrow: "КОНТАКТЫ И ИНФОРМАЦИЯ",
        title: "Будем рады тебя видеть.",
        description:
            "По вопросам передачи взноса обращайся к брату Николаю.",
        person: "Брат Николай",
        role: "Ответственный за сбор средств",
        priceLabel: "Стоимость участия",
        deadlineLabel: "Просьба передать средства до",
        paymentInfo:
            "Собранные средства пойдут на аренду помещения и питание.",
        closing: "Божьих благословений!",
        call: "Позвонить",
        whatsapp: "Написать в WhatsApp",
    },
    uk: {
        eyebrow: "КОНТАКТИ ТА ІНФОРМАЦІЯ",
        title: "Будемо раді тебе бачити!",
        description:
            "З питань матеріального збору звертайся до брата Миколи.",
        person: "Брат Микола",
        role: "Відповідальний за збір фінансів",
        priceLabel: "Матеріальний збір",
        deadlineLabel: "Прохання передати кошти до",
        paymentInfo:
            "Матеріальний збір становить 40 € з людини. " +
            "Це допоможе покрити витрати на оренду приміщення та харчування.",
        closing: "Будьте Богом благословенні!",
        call: "Зателефонувати",
        whatsapp: "Написати у WhatsApp",
    },
};

const PHONE = "+380983957158";
const WHATSAPP_URL = `https://wa.me/${PHONE.replace(/\D/g, "")}`;

function ContactSection({ lang }: ContactSectionProps) {
    const t = contactContent[lang];

    return (
        <footer className="contact-section" id="contact">
            <div className="contact-section__container">
                <header className="contact-section__header">
                    <span className="contact-section__eyebrow">
                        {t.eyebrow}
                    </span>

                    <h2>{t.title}</h2>
                    <p>{t.description}</p>
                </header>

                <div className="contact-section__card">
                    <div className="contact-section__person">
                        <span className="contact-section__icon">
                            ✦
                        </span>

                        <div>
                            <h3>{t.person}</h3>
                            <p>{t.role}</p>
                        </div>
                    </div>

                    <a
                        className="contact-section__phone"
                        href={`tel:${PHONE}`}
                    >
                        +380 98 395 7158
                    </a>

                    <div className="contact-section__actions">
                        <a
                            className="contact-section__call"
                            href={`tel:${PHONE}`}
                        >
                            {t.call} ↗
                        </a>

                        <a
                            className="contact-section__whatsapp"
                            href={WHATSAPP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${t.whatsapp} — ${t.person}`}
                        >
                            <svg
                                viewBox="0 0 32 32"
                                width="19"
                                height="19"
                                fill="currentColor"
                                aria-hidden="true"
                            >
                                <path d="M16 .8A15.1 15.1 0 0 0 3 23.5L.9 31l7.7-2A15.2 15.2 0 1 0 16 .8Zm0 27.5a12.2 12.2 0 0 1-6.2-1.7l-.5-.3-4.5 1.2 1.2-4.4-.3-.5A12.4 12.4 0 1 1 16 28.3Zm6.8-9.3c-.4-.2-2.2-1.1-2.5-1.2-.3-.1-.5-.2-.7.2-.2.3-1 1.2-1.2 1.4-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3.1-1.9-1.1-1-1.9-2.2-2.1-2.6-.2-.4 0-.6.2-.8l.6-.7.4-.6c.1-.2.1-.5 0-.7l-1.1-2.7c-.3-.7-.6-.6-.8-.6h-.7c-.3 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.1s1.3 3.6 1.5 3.8c.2.2 2.6 4 6.3 5.6.9.4 1.6.6 2.1.8.9.3 1.7.2 2.3.1.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.7.2-1.8-.1-.2-.3-.3-.7-.5Z" />
                            </svg>
                            {t.whatsapp}
                        </a>
                    </div>
                </div>

                <div className="contact-section__payment">
                    <div>
                        <span>{t.priceLabel}</span>
                        <strong>40 €</strong>
                    </div>

                    <div>
                        <span>{t.deadlineLabel}</span>
                        <strong>21.12.2026</strong>
                    </div>
                </div>

                <p className="contact-section__info">
                    {t.paymentInfo}
                </p>

                <p className="contact-section__closing">
                    {t.closing} ❄
                </p>

                <div className="contact-section__bottom">
                    <span>YOUTH · CHRISTMAS 2026</span>
                    <span>26.12.2026</span>
                </div>

                <p className="contact-section__developer">
                    Developed by Dmytro Malynskyi
                </p>
            </div>
        </footer>
    );
}

export default ContactSection;
