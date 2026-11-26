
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
    },

};

const PHONE = "+380983957158";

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

                    <a
                        className="contact-section__call"
                        href={`tel:${PHONE}`}
                    >
                        {t.call} ↗
                    </a>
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
            </div>
        </footer>
    );
}

export default ContactSection;
