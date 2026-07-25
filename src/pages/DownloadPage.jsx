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

export default function DownloadPage() {
  const [release, setRelease] = useState(null)
  const [helpOpen, setHelpOpen] = useState(false)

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

  return (
    <div className="page-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <Header />

      <main className="download-main">
        <section className="download-heading">
          <span className="eyebrow">ANDROID DOWNLOAD</span>
          <h1>Choose your device version.</h1>
          <p>
            Download Spin Rush Heroes directly. Google Play distribution is not available yet.
          </p>
          {release?.minVersion && <span className="release-pill">Latest version {release.minVersion}</span>}
        </section>

        <section className="download-grid" aria-label="Android APK downloads">
          <article className="download-card recommended">
            <span className="download-badge">RECOMMENDED</span>
            <div className="download-icon">64</div>
            <h2>Modern Android</h2>
            <p>For most phones and tablets released in recent years.</p>
            <code>arm64-v8a</code>
            <a
              className={`button button-primary ${downloads.arm64 ? '' : 'button-disabled'}`}
              href={downloads.arm64 || undefined}
            >
              Download ARM64 APK
            </a>
          </article>

          <article className="download-card">
            <span className="download-badge secondary">COMING SOON</span>
            <div className="download-icon legacy">32</div>
            <h2>Older Android</h2>
            <p>Compatibility build for older 32-bit Android devices.</p>
            <code>armeabi-v7a</code>
            <a
              className={`button button-ghost ${downloads.armv7 ? '' : 'button-disabled'}`}
              href={downloads.armv7 || undefined}
            >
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
          <button className="button button-ghost" type="button" onClick={() => setHelpOpen(true)}>
            Open installation help
          </button>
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
            style={{
              width: 'min(760px, 100%)',
              maxHeight: 'calc(100vh - 40px)',
              overflowY: 'auto',
              textAlign: 'left',
            }}
          >
            <button className="help-close" type="button" aria-label="Close" onClick={() => setHelpOpen(false)}>×</button>
            <img src="/rushi-icon.svg" alt="" />
            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <span className="eyebrow">INSTALLATION GUIDE</span>
              <h2 id="install-help-title">Install Spin Rush Heroes on Android</h2>
              <p style={{ marginBottom: 0 }}>
                Android may show different menu names depending on the phone brand and system version.
              </p>
            </div>

            <div style={{ display: 'grid', gap: '14px' }}>
              <section style={guideSectionStyle}>
                <h3 style={guideHeadingStyle}>1. Download the correct APK</h3>
                <ol style={guideListStyle}>
                  <li>Choose the recommended <strong>ARM64</strong> version for most recent phones and tablets.</li>
                  <li>Wait for the download to finish. The file usually appears in <strong>Downloads</strong>.</li>
                  <li>If you received the APK through WhatsApp, Telegram or email, tap the attached file after it finishes downloading.</li>
                </ol>
              </section>

              <section style={guideSectionStyle}>
                <h3 style={guideHeadingStyle}>2. Allow installation from this source</h3>
                <ol style={guideListStyle}>
                  <li>Tap the downloaded APK.</li>
                  <li>If Android blocks it, tap <strong>Settings</strong> in the warning.</li>
                  <li>Enable <strong>Allow from this source</strong> for the app you used to open the file, such as Chrome, Files, My Files or WhatsApp.</li>
                  <li>Go back and tap <strong>Install</strong>.</li>
                </ol>
                <p style={{ color: '#8f99ba', lineHeight: 1.6, margin: '12px 0 0' }}>
                  This permission applies only to the selected source app. You can disable it again after installation.
                </p>
              </section>

              <section style={guideSectionStyle}>
                <h3 style={guideHeadingStyle}>3. If Google Play Protect shows a warning</h3>
                <ol style={guideListStyle}>
                  <li>Make sure the APK was downloaded from this official Spin Rush Heroes page.</li>
                  <li>Open the warning details or tap <strong>More details</strong>.</li>
                  <li>Choose <strong>Install anyway</strong> only when the file comes from the official download link.</li>
                </ol>
              </section>

              <section style={guideSectionStyle}>
                <h3 style={guideHeadingStyle}>Family Link supervised devices</h3>
                <ol style={guideListStyle}>
                  <li>The parent may need to approve the installation or change the supervised device settings.</li>
                  <li>On the parent phone, open <strong>Google Family Link</strong>, select the child, then review the device and app restrictions.</li>
                  <li>Allow apps from outside Google Play when that option is available, then retry the APK installation on the child device.</li>
                  <li>If the setting is unavailable or locked, the parent may need to install the APK directly on the supervised device using the parent approval or PIN.</li>
                </ol>
                <p style={{ color: '#f7df85', lineHeight: 1.6, margin: '12px 0 0' }}>
                  Family Link options vary by the child's age, account type, Android version and regional policies.
                </p>
              </section>

              <section style={guideSectionStyle}>
                <h3 style={guideHeadingStyle}>Xiaomi, Redmi and POCO — MIUI / HyperOS</h3>
                <ol style={guideListStyle}>
                  <li>Open <strong>Settings → Privacy protection → Special permissions → Install unknown apps</strong>.</li>
                  <li>Select the app opening the APK, such as Chrome, File Manager or WhatsApp.</li>
                  <li>Enable <strong>Allow from this source</strong>, then open the APK again.</li>
                  <li>If Xiaomi Security still blocks it, check the installer screen for an additional confirmation or security scan result.</li>
                  <li>On devices using parental controls, Second Space or restricted profiles, repeat the permission inside the active profile.</li>
                </ol>
              </section>

              <section style={guideSectionStyle}>
                <h3 style={guideHeadingStyle}>Samsung, OPPO, realme, OnePlus and other brands</h3>
                <ul style={guideListStyle}>
                  <li><strong>Samsung:</strong> Settings → Security and privacy → More security settings → Install unknown apps.</li>
                  <li><strong>OPPO / realme / OnePlus:</strong> Settings → Security or Privacy → Installation sources / Install unknown apps.</li>
                  <li><strong>Huawei:</strong> Settings → Security → More settings → Install apps from external sources.</li>
                  <li>Menu names can differ slightly. Search Settings for <strong>unknown apps</strong> or <strong>installation sources</strong>.</li>
                </ul>
              </section>

              <section style={guideSectionStyle}>
                <h3 style={guideHeadingStyle}>Updating the game</h3>
                <ol style={guideListStyle}>
                  <li>Download the newer APK from this page.</li>
                  <li>Open it and choose <strong>Update</strong>. Do not uninstall the previous version first.</li>
                  <li>If Android says the app cannot be installed, verify that the new APK is compatible with your device and was downloaded completely.</li>
                </ol>
              </section>

              <section style={guideSectionStyle}>
                <h3 style={guideHeadingStyle}>Common problems</h3>
                <ul style={guideListStyle}>
                  <li><strong>“App not installed”:</strong> free some storage space, download the APK again and check that you selected the correct architecture.</li>
                  <li><strong>“Package appears invalid”:</strong> the download may be incomplete or corrupted. Delete it and download it again.</li>
                  <li><strong>Install button does nothing:</strong> close floating apps, screen filters or accessibility overlays and retry.</li>
                  <li><strong>Older 32-bit device:</strong> use the ARMv7 build when it becomes available.</li>
                  <li><strong>Still blocked:</strong> ask the device owner or parent to review security, work-profile or parental-control restrictions.</li>
                </ul>
              </section>
            </div>

            <div style={{ textAlign: 'center' }}>
              <button className="button button-primary" type="button" onClick={() => setHelpOpen(false)}>Done</button>
            </div>
          </section>
        </div>
      )}
    </div>
  )
}
