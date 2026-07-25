import { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'

const releaseApi = import.meta.env.VITE_RELEASE_API_URL
  || 'https://snowy-sound-d5da.fmginteractivestudio.workers.dev'
const defaultDownloads = {
  arm64: 'https://github.com/flaigueglia85/srh-download/releases/download/v1.0.0/SpinRushHeroes.arm64-v8a.apk',
  armv7: '',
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
            <h2>Installing an APK is easy.</h2>
            <p>The complete guided installation will be added here.</p>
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
          >
            <button className="help-close" type="button" aria-label="Close" onClick={() => setHelpOpen(false)}>×</button>
            <img src="/rushi-icon.svg" alt="" />
            <span className="eyebrow">INSTALLATION GUIDE</span>
            <h2 id="install-help-title">Guide coming soon</h2>
            <p>
              The step-by-step instructions will appear in this window as soon as they are ready.
            </p>
            <button className="button button-primary" type="button" onClick={() => setHelpOpen(false)}>Got it</button>
          </section>
        </div>
      )}
    </div>
  )
}
