
import { useState } from "react";
import InvitationHero from "./components/InvitationHero";
import EventDetails from "./components/EventDetails";
import EventProgram from "./components/EventProgram";
import RegistrationForm from "./components/RegistrationForm";
import ContactSection from "./components/ContactSection";
import type { Language } from "./config/event";
import "./index.css";

function App() {
  const [lang, setLang] = useState<Language>("de");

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
              : "Контакт"}
      </a>

      {/* Language switcher */}
      <div className="language-switcher">
        {(["de", "en", "ru", "uk"] as const).map((language) => (
          <button
            key={language}
            type="button"
            onClick={() => setLang(language)}
            className={lang === language ? "active" : ""}
            aria-pressed={lang === language}
          >
            {language === "uk" ? "UA" : language.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Website sections */}
      <InvitationHero lang={lang} />
      <EventDetails lang={lang} />
      <EventProgram lang={lang} />
      <RegistrationForm lang={lang} />
      <ContactSection lang={lang} />
    </main>
  );
}

export default App;
