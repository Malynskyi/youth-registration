
import type { Language } from "../config/event";
import "./EventProgram.css";

type ProgramItem = {
    time: string;
    title: string;
};

const schedule: Record<Language, ProgramItem[]> = {
    de: [
        { time: "11:00", title: "Ankunft, Frühstück und Informationen" },
        { time: "12:00", title: "Weihnachtsjugendgottesdienst" },
        { time: "14:30", title: "Mittagessen und Gemeinschaft" },
        { time: "16:00", title: "Festliches Programm und Gemeinschaft" },
        { time: "18:30", title: "Rückblick, Dank an Gott und Abschlussgebet" },
        { time: "19:00", title: "Festliches Abendessen und Abreise" },
    ],
    en: [
        { time: "11:00", title: "Arrival, breakfast and information" },
        { time: "12:00", title: "Christmas youth service" },
        { time: "14:30", title: "Lunch and fellowship" },
        { time: "16:00", title: "Christmas program and fellowship" },
        { time: "18:30", title: "Reflection, thanksgiving and closing prayer" },
        { time: "19:00", title: "Festive dinner and departure" },
    ],
    ru: [
        { time: "11:00", title: "Прибытие, завтрак и информация" },
        { time: "12:00", title: "Рождественское молодёжное служение" },
        { time: "14:30", title: "Обед и общение" },
        { time: "16:00", title: "Праздничная программа и общение" },
        { time: "18:30", title: "Итоги, благодарность Богу и заключительная молитва" },
        { time: "19:00", title: "Праздничный ужин и отъезд" },
    ],

    uk: [
        {
            time: "11:00",
            title: "Приїзд молоді, сніданок та загальна інформація",
        },
        {
            time: "12:00",
            title: "Різдвяне молодіжне служіння",
        },
        {
            time: "14:30",
            title: "Обід та спілкування",
        },
        {
            time: "16:00",
            title: "Святкова програма, спілкування",
        },
        {
            time: "18:30",
            title: "Підведення підсумків, подяка Богові та завершальна молитва",
        },
        {
            time: "19:00",
            title: "Святкова вечеря та від'їзд молоді",
        },
    ],

};

const translations = {
    de: {
        eyebrow: "WEIHNACHTEN 2026",
        title: "Geboren, um zu retten!",
        subtitle: "Unser gemeinsames Tagesprogramm",
        participate: "Gestalte das Programm mit!",
        description: "Du kannst ein Lied, Gedicht oder Zeugnis beitragen.",
    },
    en: {
        eyebrow: "CHRISTMAS 2026",
        title: "Born to Save!",
        subtitle: "Our program for the day",
        participate: "Be part of the program!",
        description: "You can contribute a song, poem or testimony.",
    },
    ru: {
        eyebrow: "РОЖДЕСТВО 2026",
        title: "Рождённый, чтобы спасать!",
        subtitle: "Программа нашей встречи",
        participate: "Прими участие в программе!",
        description: "Ты можешь подготовить песню, стихотворение или свидетельство.",
    },

    uk: {
        eyebrow: "РІЗДВО 2026",
        title: "Народжений, щоб Спасати!",
        subtitle: "Програма Різдвяного молодіжного заходу",
        participate: "Долучайся до святкової програми!",
        description:
            "У тебе є можливість взяти участь у програмі: " +
            "пісня, вірш або свідоцтво.",
    },

};

function EventProgram({ lang }: { lang: Language }) {
    const t = translations[lang];

    return (
        <section className="event-program" id="program">
            <div className="event-program__container">
                <header className="event-program__heading">
                    <span>{t.eyebrow}</span>
                    <h2>{t.title}</h2>
                    <p>{t.subtitle}</p>
                </header>

                <ol className="event-program__timeline">
                    {schedule[lang].map((item) => (
                        <li className="event-program__item" key={item.time}>
                            <time>{item.time}</time>
                            <span className="event-program__dot" aria-hidden="true" />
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
