
import { useEffect, useState } from "react";
import type { Language } from "../config/event";
import "./EventCountdown.css";

const EVENT_DATE = new Date("2026-12-26T11:00:00+01:00");

const labels = {
    de: ["Tage", "Stunden", "Minuten", "Sekunden"],
    en: ["Days", "Hours", "Minutes", "Seconds"],
    ru: ["Дней", "Часов", "Минут", "Секунд"],
    uk: ["Днів", "Годин", "Хвилин", "Секунд"],

};

function getTimeLeft() {
    const difference = Math.max(
        0,
        EVENT_DATE.getTime() - Date.now()
    );

    const seconds = Math.floor(difference / 1000);

    return [
        Math.floor(seconds / 86400),
        Math.floor((seconds % 86400) / 3600),
        Math.floor((seconds % 3600) / 60),
        seconds % 60,
    ];
}

function EventCountdown({ lang }: { lang: Language }) {
    const [time, setTime] = useState(getTimeLeft);

    useEffect(() => {
        const timer = window.setInterval(() => {
            setTime(getTimeLeft());
        }, 1000);

        return () => window.clearInterval(timer);
    }, []);

    return (
        <div className="countdown">
            {time.map((value, index) => (
                <div className="countdown__item" key={index}>
                    <strong>{String(value).padStart(2, "0")}</strong>
                    <span>{labels[lang][index]}</span>
                </div>
            ))}
        </div>
    );
}

export default EventCountdown;
