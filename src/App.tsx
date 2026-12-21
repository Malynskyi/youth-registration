
import { useState } from "react";
import InvitationHero from "./components/InvitationHero";
import EventDetails from "./components/EventDetails";
import EventProgram from "./components/EventProgram";
import ContactSection from "./components/ContactSection";
import type { Language } from "./config/event";
import "./index.css";

const closedContent: Record<
  Language,
  { title: string; description: string }
> = {
  de: {
    title: "Die Anmeldung ist abgeschlossen",
    description:
      "Vielen Dank für euer Interesse und eure Anmeldungen! " +
      "Wir freuen uns darauf, euch am 26. Dezember bei unserem " +
      "Weihnachtstreffen begrüßen zu dürfen.",
  },

  en: {
    title: "Registration is closed",
    description:
      "Thank you for your interest and for registering! " +
      "We look forward to welcoming you to our Christmas Youth " +
      "Gathering on December 26.",
  },

  ru: {
    title: "Регистрация завершена",
    description:
      "Спасибо всем за интерес и регистрацию! " +
      "С нетерпением ждём встречи с вами 26 декабря " +
      "на нашей рождественской молодёжной встрече.",
  },

  uk: {
    title: "Реєстрацію завершено",
    description:
      "Щиро дякуємо всім за зацікавленість та реєстрацію! " +
      "З нетерпінням чекаємо на зустріч із вами 26 грудня " +
      "на нашому різдвяному молодіжному заході.",
  },
};

function App() {
  const [lang, setLang] = useState<Language>("de");
  const content = closedContent[lang];

  return (
    <main>
      {/* Contact navigation */}
      <a className="contact-nav" href="#contact">
        {lang === "de"
          ? "Kontakt"
          : lang === "en"
            ? "Contact"
            : lang === "uk"
              ? "Контакти"
              : "Контакты"}
      </a>

      {/* Language switcher */}
      <div className="language-switcher">
        {(["de", "en", "ru", "uk"] as const).map(
          (language) => (
            <button
              key={language}
              type="button"
              onClick={() => setLang(language)}
              className={lang === language ? "active" : ""}
              aria-pressed={lang === language}
            >
              {language === "uk"
                ? "UA"
                : language.toUpperCase()}
            </button>
          )
        )}
      </div>

      {/* Existing website sections */}
      <InvitationHero lang={lang} />
      <EventDetails lang={lang} />
      <EventProgram lang={lang} />

      {/* Registration closed message */}
      <section
        className="registration-closed"
        id="registration"
        aria-labelledby="registration-closed-title"
      >
        <div className="registration-closed__content">
          <span
            className="registration-closed__icon"
            aria-hidden="true"
          >
            ✦
          </span>

          <h2 id="registration-closed-title">
            {content.title}
          </h2>

          <p>{content.description}</p>
        </div>
      </section>

      <ContactSection lang={lang} />
    </main>
  );
}

export default App;
