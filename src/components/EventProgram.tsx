
import {
    eventSchedule,
    type Language,
} from "../config/event";

import "./EventProgram.css";

const translations = {
    de: {
        eyebrow: "WEIHNACHTEN 2026",
        title: "Geboren, um zu retten!",
        subtitle: "Unser gemeinsames Tagesprogramm",
        participate: "Gestalte das Programm mit!",
        description:
            "Du kannst dich mit einem Lied, Gedicht oder Zeugnis am Programm beteiligen " +
            "oder gerne etwas Süßes für alle mitbringen.",
    },

    en: {
        eyebrow: "CHRISTMAS 2026",
        title: "Born to Save!",
        subtitle: "Our program for the day",
        participate: "Be part of the program!",
        description:
            "You can contribute a song, poem or testimony to the program, " +
            "or bring something sweet to share with everyone.",
    },

    ru: {
        eyebrow: "РОЖДЕСТВО 2026",
        title: "Рождённый, чтобы спасать!",
        subtitle: "Программа нашей встречи",
        participate: "Прими участие в программе!",
        description:
            "Ты можешь принять участие в праздничной программе с песней, " +
            "стихотворением или свидетельством, а также принести " +
            "что-нибудь сладкое к общему столу.",
    },

    uk: {
        eyebrow: "РІЗДВО 2026",
        title: "Народжений, щоб Спасати!",
        subtitle: "Програма Різдвяного молодіжного заходу",
        participate: "Долучайся до святкової програми!",
        description:
            "Ти можеш взяти участь у святковій програмі з піснею, " +
            "віршем або свідоцтвом, а також принести із собою " +
            "щось солоденьке до спільного столу.",
    },
};

function EventProgram({ lang }: { lang: Language }) {
    const t = translations[lang];
    const schedule = eventSchedule[lang];

    return (
        <section className="event-program" id="program">
            <div className="event-program__container">
                <header className="event-program__heading">
                    <span>{t.eyebrow}</span>
                    <h2>{t.title}</h2>
                    <p>{t.subtitle}</p>
                </header>

                <ol className="event-program__timeline">
                    {schedule.map((item) => (
                        <li
                            className="event-program__item"
                            key={item.time}
                        >
                            <time>{item.time}</time>

                            <span
                                className="event-program__dot"
                                aria-hidden="true"
                            />

                            <p>{item.title}</p>
                        </li>
                    ))}
                </ol>

                <div className="event-program__participation">
                    <h3>{t.participate}</h3>
                    <p>{t.description}</p>
                </div>
            </div>
        </section>
    );
}

export default EventProgram;
