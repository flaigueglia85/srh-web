import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './styles.css'

const proxiedReleaseDownloads = [
  {
    suffix: '/SpinRushHeroes.arm64-v8a.apk',
    endpoint: '/api/download/arm64',
    filename: 'SpinRushHeroes.arm64-v8a.apk',
  },
  {
    suffix: '/SpinRushHeroes.armeabi-v7a.apk',
    endpoint: '/api/download/armv7',
    filename: 'SpinRushHeroes.armeabi-v7a.apk',
  },
]

function resolveProxiedReleaseDownload(href) {
  try {
    const url = new URL(href, window.location.href)
    if (url.protocol !== 'https:' || url.hostname !== 'github.com') return null
    if (!url.pathname.startsWith('/flaigueglia85/srh-download/releases/download/')) return null

    return proxiedReleaseDownloads.find((download) => url.pathname.endsWith(download.suffix)) || null
  } catch {
    return null
  }
}

document.addEventListener('click', (event) => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return
  }

  const link = event.target.closest?.('a[href]')
  if (!link) return

  const download = resolveProxiedReleaseDownload(link.href)
  if (!download) return

  event.preventDefault()

  const trigger = document.createElement('a')
  trigger.href = download.endpoint
  trigger.download = download.filename
  trigger.hidden = true
  document.body.appendChild(trigger)
  trigger.click()
  trigger.remove()
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
