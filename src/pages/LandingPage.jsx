import Header from '../components/Header'
import Footer from '../components/Footer'

const modes = [
  {
    icon: '⚡',
    title: 'Rush Runs',
    text: 'Sprint through colorful worlds, dodge hazards and chase your best score.',
  },
  {
    icon: '🛡️',
    title: 'Guardian Rush',
    text: 'Defend the core, stop incoming waves and build the perfect survival run.',
  },
  {
    icon: '💣',
    title: 'Rift Bomb',
    text: 'Grab, charge and deliver the bomb in fast competitive arena matches.',
  },
]

export default function LandingPage() {
  return (
    <div className="page-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <Header />

      <main>
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow">A NEW ARCADE ADVENTURE</span>
            <h1>
              Spin fast.<br />
              Fight smart.<br />
              <span>Become a Hero.</span>
            </h1>
            <p>
              Enter a bright, chaotic universe packed with speed, challenges,
              heroes and bite-sized game modes made for one more run.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#game">
                Discover the game
              </a>
              <a className="button button-ghost" href="#coming-soon">
                Coming soon
              </a>
            </div>

            <div className="mini-stats">
              <div><strong>Fast</strong><span>Arcade action</span></div>
              <div><strong>Fresh</strong><span>Multiple modes</span></div>
              <div><strong>Competitive</strong><span>Orbits & rankings</span></div>
            </div>
          </div>

          <div className="hero-visual" aria-label="Spin Rush Heroes mascot">
            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />
            <div className="mascot-card">
              <span className="floating-badge badge-one">+ ORBITS</span>
              <span className="floating-badge badge-two">RUSH!</span>
              <img src="/rushi-mark.svg" alt="Rushi, Spin Rush Heroes mascot" />
              <div className="logo-lockup">
                <span>SPIN RUSH</span>
                <strong>HEROES</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="section intro" id="game">
          <span className="eyebrow">WELCOME TO THE RUSH</span>
          <h2>A world built around movement, timing and glorious chaos.</h2>
          <p>
            Pick your hero, master every mode and climb the rankings.
            Spin Rush Heroes mixes quick sessions with meaningful progression,
            colorful worlds and a clean arcade feel.
          </p>
        </section>

        <section className="mode-grid">
          {modes.map((mode) => (
            <article className="mode-card" key={mode.title}>
              <div className="mode-icon">{mode.icon}</div>
              <h3>{mode.title}</h3>
              <p>{mode.text}</p>
              <span className="card-tag">PLAY YOUR WAY</span>
            </article>
          ))}
        </section>

        <section className="feature-banner">
          <div>
            <span className="eyebrow">MEET YOUR HEROES</span>
            <h2>Different styles. Different powers. Same rush.</h2>
            <p>
              Unlock a growing roster of heroes, improve their abilities and
              find the perfect one for every challenge.
            </p>
          </div>
          <div className="hero-chips" aria-hidden="true">
            <span>RUNE</span>
            <span>JAB</span>
            <span>RIO</span>
            <span>RIFF</span>
          </div>
        </section>

        <section className="cta-section" id="coming-soon">

            <img src="/rushi-icon.svg" alt="" style={{ height: '100px !important' }} />
            <span className="eyebrow" style={{ height: '100px !important', verticalAlign: 'bottom' , marginLeft: '10px' }}>THE ADVENTURE IS GETTING READY</span>

          <h2>Spin Rush Heroes is coming soon.</h2>
          <p>Follow the project and get ready to enter the Rush.</p>
          <a className="button button-primary" href="mailto:fmginteractivestudio@gmail.com">
            Contact the team
          </a>
        </section>
      </main>

      <Footer />
    </div>
  )
}
