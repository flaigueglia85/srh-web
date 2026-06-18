import Header from '../components/Header'
import Footer from '../components/Footer'

export default function PrivacyPage() {
  return (
    <div className="page-shell privacy-shell">
      <Header />

      <main className="privacy-main">
        <div className="privacy-heading">
          <span className="eyebrow">LEGAL</span>
          <h1>Privacy Policy</h1>
          <p>Last updated: June 18, 2026</p>
        </div>

        <article className="privacy-card">
          <section>
            <h2>1. About this policy</h2>
            <p>
              This Privacy Policy explains how Spin Rush Heroes handles
              information when you use the game, its online services, or this website.
            </p>
          </section>

          <section>
            <h2>2. Information we may process</h2>
            <p>
              Depending on the features you use, we may process technical and
              gameplay information such as a player identifier, device and
              platform information, session data, game progress, match results,
              diagnostics, crash information and online service authentication data.
            </p>
          </section>

          <section>
            <h2>3. Epic Online Services</h2>
            <p>
              Spin Rush Heroes may use Epic Online Services (EOS) to provide
              online features such as authentication, connectivity, matchmaking
              or multiplayer services. Epic may process information in accordance
              with its own privacy terms and policies.
            </p>
          </section>

          <section>
            <h2>4. How information is used</h2>
            <p>
              Information is used only to operate and secure the game, provide
              online functionality, maintain player progress, diagnose technical
              problems, prevent abuse and improve the game experience.
            </p>
          </section>

          <section>
            <h2>5. Data sharing</h2>
            <p>
              We do not sell personal information. Information may be shared with
              service providers only when required to operate the game and its
              online features, or when required by law.
            </p>
          </section>

          <section>
            <h2>6. Data retention</h2>
            <p>
              Information is retained only for as long as reasonably necessary
              to provide the relevant services, comply with legal obligations,
              resolve disputes and protect the security of the game.
            </p>
          </section>

          <section>
            <h2>7. Your rights</h2>
            <p>
              Depending on where you live, you may have rights concerning access,
              correction or deletion of your personal information. You may contact
              us using the address below.
            </p>
          </section>

          <section>
            <h2>8. Children</h2>
            <p>
              The game is not intended to knowingly collect personal information
              from children below the minimum age required by applicable law
              without appropriate authorization.
            </p>
          </section>

          <section>
            <h2>9. Contact</h2>
            <p>
              For privacy requests or questions, contact:
              <br />
              <a href="mailto:fmginteractivestudio@gmail.com">fmginteractivestudio@gmail.com</a>
            </p>
          </section>
{/* 
          <div className="privacy-note">
            Before publishing, replace the contact email and review this policy
            against the services actually enabled in the game.
          </div> */}
        </article>
      </main>

      <Footer />
    </div>
  )
}
