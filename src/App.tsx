import { useState, type FormEvent } from 'react'
import InvitationHero from "./components/InvitationHero";


function App() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="page">
      <InvitationHero />
      <header className="header">
        <div className="logo">YOUTH<span>.</span></div>
        <span>YOUTH REGISTRATION 2026</span>
      </header>

      <div className="content">
        <section className="intro">
          <p className="eyebrow">YOU ARE INVITED</p>
          <h1>
            Glaube.
            <br />
            Gemeinschaft.
            <br />
            <span>Jugend.</span>
          </h1>
          <p>
            Ein Ort für Begegnungen, neue Freundschaften
            und gemeinsame Zeit mit Gott.
          </p>
        </section>

        <section className="form-card">
          {submitted ? (
            <div className="success">
              <h2>Vielen Dank! 🎉</h2>
              <p>Das Testformular wurde erfolgreich ausgefüllt.</p>
              <button onClick={() => setSubmitted(false)}>
                Zurück
              </button>
            </div>
          ) : (
            <>
              <h2>Jetzt anmelden</h2>
              <p className="subtitle">
                Wir freuen uns auf dich!
              </p>

              <form onSubmit={handleSubmit}>
                <label>
                  Vorname
                  <input name="firstName" required
                    placeholder="Dein Vorname" />
                </label>

                <label>
                  Nachname
                  <input name="lastName" required
                    placeholder="Dein Nachname" />
                </label>

                <label>
                  E-Mail
                  <input name="email" type="email" required
                    placeholder="name@example.com" />
                </label>

                <label>
                  Gemeinde
                  <input name="church" required
                    placeholder="Deine Gemeinde" />
                </label>

                <button type="submit">
                  Jetzt anmelden →
                </button>
              </form>
            </>
          )}
        </section>
      </div>
    </main>
  )
}

export default App