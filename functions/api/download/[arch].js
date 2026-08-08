const DEFAULT_RELEASE_API = 'https://snowy-sound-d5da.fmginteractivestudio.workers.dev'

const ARCHITECTURES = {
  arm64: {
    key: 'arm64',
    filename: 'SpinRushHeroes.arm64-v8a.apk',
  },
  armv7: {
    key: 'armv7',
    filename: 'SpinRushHeroes.armeabi-v7a.apk',
  },
}

function textResponse(message, status) {
  return new Response(message, {
    status,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}

function isAllowedReleaseUrl(value) {
  try {
    const url = new URL(value)
    return url.protocol === 'https:'
      && url.hostname === 'github.com'
      && url.pathname.startsWith('/flaigueglia85/srh-download/releases/download/')
      && url.pathname.toLowerCase().endsWith('.apk')
  } catch {
    return false
  }
}

function copyHeader(source, target, name) {
  const value = source.get(name)
  if (value) target.set(name, value)
}

export async function onRequest(context) {
  const { request, params, env } = context

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response(null, {
      status: 405,
      headers: { Allow: 'GET, HEAD' },
    })
  }

  const architecture = ARCHITECTURES[params.arch]
  if (!architecture) {
    return textResponse('Unknown Android architecture.', 404)
  }

  const releaseApi = (env.RELEASE_API_URL || DEFAULT_RELEASE_API).replace(/\/$/, '')

  let release
  try {
    const response = await fetch(`${releaseApi}/client/version`, {
      headers: { Accept: 'application/json' },
      cf: { cacheTtl: 0 },
    })

    if (!response.ok) {
      return textResponse('Release service is temporarily unavailable.', 502)
    }

    release = await response.json()
  } catch {
    return textResponse('Release service is temporarily unavailable.', 502)
  }

  const apkUrl = release?.downloads?.[architecture.key]
  if (!apkUrl) {
    return textResponse('This Android build is not available yet.', 404)
  }

  if (!isAllowedReleaseUrl(apkUrl)) {
    return textResponse('The configured release URL is not allowed.', 502)
  }

  const upstreamHeaders = new Headers({
    Accept: 'application/octet-stream',
  })

  copyHeader(request.headers, upstreamHeaders, 'Range')
  copyHeader(request.headers, upstreamHeaders, 'If-Range')

  let upstream
  try {
    upstream = await fetch(apkUrl, {
      method: request.method,
      headers: upstreamHeaders,
      redirect: 'follow',
    })
  } catch {
    return textResponse('The release asset could not be reached.', 502)
  }

  if (upstream.status === 416) {
    const headers = new Headers({
      'Cache-Control': 'no-store',
      'Accept-Ranges': 'bytes',
    })
    copyHeader(upstream.headers, headers, 'Content-Range')
    return new Response(null, { status: 416, headers })
  }

  if (upstream.status !== 200 && upstream.status !== 206) {
    return textResponse('The release asset is currently unavailable.', 502)
  }

  const headers = new Headers()
  headers.set('Content-Type', upstream.headers.get('Content-Type') || 'application/vnd.android.package-archive')
  headers.set('Content-Disposition', `attachment; filename="${architecture.filename}"`)
  headers.set('Cache-Control', 'private, no-store')
  headers.set('X-Content-Type-Options', 'nosniff')

  copyHeader(upstream.headers, headers, 'Content-Length')
  copyHeader(upstream.headers, headers, 'Accept-Ranges')
  copyHeader(upstream.headers, headers, 'Content-Range')
  copyHeader(upstream.headers, headers, 'ETag')
  copyHeader(upstream.headers, headers, 'Last-Modified')

  if (!headers.has('Accept-Ranges')) {
    headers.set('Accept-Ranges', 'bytes')
  }

  return new Response(request.method === 'HEAD' ? null : upstream.body, {
    status: upstream.status,
    headers,
  })
}
