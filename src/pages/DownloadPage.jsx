import { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'

const releaseApi = import.meta.env.VITE_RELEASE_API_URL
  || 'https://snowy-sound-d5da.fmginteractivestudio.workers.dev'
const defaultDownloads = {
  arm64: 'https://github.com/flaigueglia85/srh-download/releases/download/v1.0.0/SpinRushHeroes.arm64-v8a.apk',
  armv7: '',
}

const guideSectionStyle = {
  padding: '18px',
  border: '1px solid rgba(255,255,255,.11)',
  borderRadius: '18px',
  background: 'rgba(255,255,255,.045)',
}

const guideHeadingStyle = {
  margin: '0 0 10px',
  fontFamily: '"Baloo 2", sans-serif',
  fontSize: '22px',
  lineHeight: 1.15,
}

const guideListStyle = {
  margin: 0,
  paddingLeft: '21px',
  color: '#adb6d3',
  lineHeight: 1.7,
}

const guideCopy = {
  en: {
    eyebrow: 'INSTALLATION GUIDE',
    title: 'Install Spin Rush Heroes on Android',
    intro: 'Android may show different menu names depending on the phone brand and system version.',
    done: 'Done',
    sections: [
      {
        title: '1. Download the correct APK',
        type: 'ol',
        items: [
          <>Choose the recommended <strong>ARM64</strong> version for most recent phones and tablets.</>,
          <>Wait for the download to finish. The file usually appears in <strong>Downloads</strong>.</>,
          <>If you received the APK through WhatsApp, Telegram or email, tap the attached file after it finishes downloading.</>,
        ],
      },
      {
        title: '2. Allow installation from this source',
        type: 'ol',
        items: [
          <>Tap the downloaded APK.</>,
          <>If Android blocks it, tap <strong>Settings</strong> in the warning.</>,
          <>Enable <strong>Allow from this source</strong> for the app you used to open the file, such as Chrome, Files, My Files or WhatsApp.</>,
          <>Go back and tap <strong>Install</strong>.</>,
        ],
        note: 'This permission applies only to the selected source app. You can disable it again after installation.',
      },
      {
        title: '3. If Google Play Protect shows a warning',
        type: 'ol',
        items: [
          <>Make sure the APK was downloaded from this official Spin Rush Heroes page.</>,
          <>Open the warning details or tap <strong>More details</strong>.</>,
          <>Choose <strong>Install anyway</strong> only when the file comes from the official download link.</>,
        ],
      },
      {
        title: 'Family Link supervised devices',
        type: 'ol',
        items: [
          <>The parent may need to approve the installation or change the supervised device settings.</>,
          <>On the parent phone, open <strong>Google Family Link</strong>, select the child, then review the device and app restrictions.</>,
          <>Allow apps from outside Google Play when that option is available, then retry the APK installation on the child device.</>,
          <>If the setting is unavailable or locked, the parent may need to install the APK directly on the supervised device using the parent approval or PIN.</>,
        ],
        warning: "Family Link options vary by the child's age, account type, Android version and regional policies.",
      },
      {
        title: 'Xiaomi, Redmi and POCO — MIUI / HyperOS',
        type: 'ol',
        items: [
          <>Open <strong>Settings → Privacy protection → Special permissions → Install unknown apps</strong>.</>,
          <>Select the app opening the APK, such as Chrome, File Manager or WhatsApp.</>,
          <>Enable <strong>Allow from this source</strong>, then open the APK again.</>,
          <>If Xiaomi Security still blocks it, check the installer screen for an additional confirmation or security scan result.</>,
          <>On devices using parental controls, Second Space or restricted profiles, repeat the permission inside the active profile.</>,
        ],
      },
      {
        title: 'Samsung, OPPO, realme, OnePlus and other brands',
        type: 'ul',
        items: [
          <><strong>Samsung:</strong> Settings → Security and privacy → More security settings → Install unknown apps.</>,
          <><strong>OPPO / realme / OnePlus:</strong> Settings → Security or Privacy → Installation sources / Install unknown apps.</>,
          <><strong>Huawei:</strong> Settings → Security → More settings → Install apps from external sources.</>,
          <>Menu names can differ slightly. Search Settings for <strong>unknown apps</strong> or <strong>installation sources</strong>.</>,
        ],
      },
      {
        title: 'Updating the game',
        type: 'ol',
        items: [
          <>Download the newer APK from this page.</>,
          <>Open it and choose <strong>Update</strong>. Do not uninstall the previous version first.</>,
          <>If Android says the app cannot be installed, verify that the new APK is compatible with your device and was downloaded completely.</>,
        ],
      },
      {
        title: 'Common problems',
        type: 'ul',
        items: [
          <><strong>“App not installed”:</strong> free some storage space, download the APK again and check that you selected the correct architecture.</>,
          <><strong>“Package appears invalid”:</strong> the download may be incomplete or corrupted. Delete it and download it again.</>,
          <><strong>Install button does nothing:</strong> close floating apps, screen filters or accessibility overlays and retry.</>,
          <><strong>Older 32-bit device:</strong> use the ARMv7 build when it becomes available.</>,
          <><strong>Still blocked:</strong> ask the device owner or parent to review security, work-profile or parental-control restrictions.</>,
        ],
      },
    ],
  },
  it: {
    eyebrow: 'GUIDA ALL’INSTALLAZIONE',
    title: 'Installa Spin Rush Heroes su Android',
    intro: 'I nomi dei menu possono cambiare in base alla marca del telefono e alla versione di Android.',
    done: 'Chiudi',
    sections: [
      {
        title: '1. Scarica l’APK corretto',
        type: 'ol',
        items: [
          <>Scegli la versione consigliata <strong>ARM64</strong>, adatta alla maggior parte degli smartphone e tablet recenti.</>,
          <>Attendi il completamento del download. Il file si trova normalmente nella cartella <strong>Download</strong>.</>,
          <>Se hai ricevuto l’APK tramite WhatsApp, Telegram o email, tocca l’allegato dopo che il download è terminato.</>,
        ],
      },
      {
        title: '2. Consenti l’installazione da questa sorgente',
        type: 'ol',
        items: [
          <>Tocca il file APK scaricato.</>,
          <>Se Android blocca l’installazione, tocca <strong>Impostazioni</strong> nell’avviso.</>,
          <>Abilita <strong>Consenti da questa sorgente</strong> per l’app usata per aprire il file, ad esempio Chrome, File, Archivio o WhatsApp.</>,
          <>Torna indietro e tocca <strong>Installa</strong>.</>,
        ],
        note: 'Il permesso vale solo per l’app selezionata. Dopo l’installazione puoi disattivarlo nuovamente.',
      },
      {
        title: '3. Se Google Play Protect mostra un avviso',
        type: 'ol',
        items: [
          <>Controlla che l’APK provenga da questa pagina ufficiale di Spin Rush Heroes.</>,
          <>Apri i dettagli dell’avviso oppure tocca <strong>Ulteriori dettagli</strong>.</>,
          <>Scegli <strong>Installa comunque</strong> soltanto se il file proviene dal link ufficiale.</>,
        ],
      },
      {
        title: 'Dispositivi supervisionati con Family Link',
        type: 'ol',
        items: [
          <>Il genitore potrebbe dover approvare l’installazione o modificare le impostazioni del dispositivo supervisionato.</>,
          <>Sul telefono del genitore, apri <strong>Google Family Link</strong>, seleziona il profilo del minore e controlla le restrizioni relative a dispositivo e app.</>,
          <>Consenti le app esterne a Google Play, quando l’opzione è disponibile, quindi riprova a installare l’APK sul dispositivo del minore.</>,
          <>Se l’impostazione non è disponibile o risulta bloccata, il genitore potrebbe dover installare direttamente l’APK usando l’approvazione o il PIN genitore.</>,
        ],
        warning: 'Le opzioni di Family Link cambiano in base all’età del minore, al tipo di account, alla versione di Android e alle regole regionali.',
      },
      {
        title: 'Xiaomi, Redmi e POCO — MIUI / HyperOS',
        type: 'ol',
        items: [
          <>Apri <strong>Impostazioni → Protezione della privacy → Autorizzazioni speciali → Installa app sconosciute</strong>.</>,
          <>Seleziona l’app che apre l’APK, ad esempio Chrome, Gestore file o WhatsApp.</>,
          <>Abilita <strong>Consenti da questa sorgente</strong>, quindi apri nuovamente l’APK.</>,
          <>Se Sicurezza Xiaomi continua a bloccarlo, controlla nella schermata di installazione la presenza di una conferma aggiuntiva o del risultato della scansione di sicurezza.</>,
          <>Se usi controllo genitori, Secondo spazio o profili limitati, abilita il permesso anche nel profilo attualmente attivo.</>,
        ],
      },
      {
        title: 'Samsung, OPPO, realme, OnePlus e altri marchi',
        type: 'ul',
        items: [
          <><strong>Samsung:</strong> Impostazioni → Sicurezza e privacy → Altre impostazioni di sicurezza → Installa app sconosciute.</>,
          <><strong>OPPO / realme / OnePlus:</strong> Impostazioni → Sicurezza o Privacy → Sorgenti di installazione / Installa app sconosciute.</>,
          <><strong>Huawei:</strong> Impostazioni → Sicurezza → Altre impostazioni → Installa app da fonti esterne.</>,
          <>I nomi possono variare leggermente. Cerca nelle Impostazioni <strong>app sconosciute</strong> oppure <strong>sorgenti di installazione</strong>.</>,
        ],
      },
      {
        title: 'Aggiornare il gioco',
        type: 'ol',
        items: [
          <>Scarica da questa pagina la nuova versione dell’APK.</>,
          <>Aprila e scegli <strong>Aggiorna</strong>. Non disinstallare prima la versione precedente.</>,
          <>Se Android segnala che l’app non può essere installata, verifica che il nuovo APK sia compatibile con il dispositivo e che il download sia completo.</>,
        ],
      },
      {
        title: 'Problemi comuni',
        type: 'ul',
        items: [
          <><strong>“App non installata”:</strong> libera spazio, scarica nuovamente l’APK e controlla di aver scelto l’architettura corretta.</>,
          <><strong>“Il pacchetto non è valido”:</strong> il download potrebbe essere incompleto o danneggiato. Elimina il file e scaricalo di nuovo.</>,
          <><strong>Il pulsante Installa non funziona:</strong> chiudi app flottanti, filtri schermo o overlay di accessibilità e riprova.</>,
          <><strong>Dispositivo 32 bit meno recente:</strong> usa la build ARMv7 quando sarà disponibile.</>,
          <><strong>Installazione ancora bloccata:</strong> chiedi al proprietario o al genitore di controllare restrizioni di sicurezza, profili di lavoro o controllo genitori.</>,
        ],
      },
    ],
  },
}

export default function DownloadPage() {
  const [release, setRelease] = useState(null)
  const [helpOpen, setHelpOpen] = useState(false)
  const [guideLanguage, setGuideLanguage] = useState('en')

  useEffect(() => {
    fetch(`${releaseApi}/client/version`)
      .then((response) => response.ok ? response.json() : Promise.reject())
      .then(setRelease)
      .catch(() => setRelease({ downloads: defaultDownloads }))
  }, [])

  useEffect(() => {
    const close = (event) => event.key === 'Escape' && setHelpOpen(false)
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [])

  useEffect(() => {
    document.body.style.overflow = helpOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [helpOpen])

  const downloads = release?.downloads || defaultDownloads
  const guide = guideCopy[guideLanguage]

  return (
    <div className="page-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <Header />

      <main className="download-main">
        <section className="download-heading">
          <span className="eyebrow">ANDROID DOWNLOAD</span>
          <h1>Choose your device version.</h1>
          <p>Download Spin Rush Heroes directly. Google Play distribution is not available yet.</p>
          {release?.minVersion && <span className="release-pill">Latest version {release.minVersion}</span>}
        </section>

        <section className="download-grid" aria-label="Android APK downloads">
          <article className="download-card recommended">
            <span className="download-badge">RECOMMENDED</span>
            <div className="download-icon">64</div>
            <h2>Modern Android</h2>
            <p>For most phones and tablets released in recent years.</p>
            <code>arm64-v8a</code>
            <a className={`button button-primary ${downloads.arm64 ? '' : 'button-disabled'}`} href={downloads.arm64 || undefined}>Download ARM64 APK</a>
          </article>

          <article className="download-card">
            <span className="download-badge secondary">COMING SOON</span>
            <div className="download-icon legacy">32</div>
            <h2>Older Android</h2>
            <p>Compatibility build for older 32-bit Android devices.</p>
            <code>armeabi-v7a</code>
            <a className={`button button-ghost ${downloads.armv7 ? '' : 'button-disabled'}`} href={downloads.armv7 || undefined}>
              {downloads.armv7 ? 'Download ARMv7 APK' : 'Temporarily unavailable'}
            </a>
          </article>
        </section>

        <section className="install-help">
          <div>
            <span className="eyebrow">NEED HELP?</span>
            <h2>Install the APK step by step.</h2>
            <p>Includes first installation, updates, Family Link and manufacturer security settings.</p>
          </div>
          <button className="button button-ghost" type="button" onClick={() => setHelpOpen(true)}>Open installation help</button>
        </section>
      </main>

      <Footer />

      {helpOpen && (
        <div className="help-overlay" role="presentation" onMouseDown={() => setHelpOpen(false)}>
          <section
            className="help-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="install-help-title"
            onMouseDown={(event) => event.stopPropagation()}
            style={{ width: 'min(760px, 100%)', maxHeight: 'calc(100vh - 40px)', overflowY: 'auto', textAlign: 'left' }}
          >
            <button className="help-close" type="button" aria-label={guideLanguage === 'it' ? 'Chiudi' : 'Close'} onClick={() => setHelpOpen(false)}>×</button>
            <img src="/rushi-icon.svg" alt="" />

            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
              <div style={{ display: 'inline-flex', gap: '4px', padding: '4px', border: '1px solid rgba(255,255,255,.13)', borderRadius: '999px', background: 'rgba(255,255,255,.06)' }}>
                {['en', 'it'].map((language) => (
                  <button
                    key={language}
                    type="button"
                    aria-pressed={guideLanguage === language}
                    onClick={() => setGuideLanguage(language)}
                    style={{
                      minWidth: '58px',
                      padding: '9px 14px',
                      border: 0,
                      borderRadius: '999px',
                      cursor: 'pointer',
                      fontWeight: 800,
                      color: guideLanguage === language ? '#171928' : '#c7cee7',
                      background: guideLanguage === language ? '#ffd632' : 'transparent',
                    }}
                  >
                    {language.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <span className="eyebrow">{guide.eyebrow}</span>
              <h2 id="install-help-title">{guide.title}</h2>
              <p style={{ marginBottom: 0 }}>{guide.intro}</p>
            </div>

            <div style={{ display: 'grid', gap: '14px' }}>
              {guide.sections.map((section) => {
                const ListTag = section.type
                return (
                  <section key={section.title} style={guideSectionStyle}>
                    <h3 style={guideHeadingStyle}>{section.title}</h3>
                    <ListTag style={guideListStyle}>
                      {section.items.map((item, index) => <li key={index}>{item}</li>)}
                    </ListTag>
                    {section.note && <p style={{ color: '#8f99ba', lineHeight: 1.6, margin: '12px 0 0' }}>{section.note}</p>}
                    {section.warning && <p style={{ color: '#f7df85', lineHeight: 1.6, margin: '12px 0 0' }}>{section.warning}</p>}
                  </section>
                )
              })}
            </div>

            <div style={{ textAlign: 'center' }}>
              <button className="button button-primary" type="button" onClick={() => setHelpOpen(false)}>{guide.done}</button>
            </div>
          </section>
        </div>
      )}
    </div>
  )
}
