import fs from 'node:fs'
import path from 'node:path'
import { Readable } from 'node:stream'
import { pipeline } from 'node:stream/promises'

const DEMO_APP_VERSION = 'v2.2.0'
const DEMO_APP_FILENAME = `android.wdio.native.app.${DEMO_APP_VERSION}.apk`
const DEMO_APP_URL = `https://github.com/webdriverio/native-demo-app/releases/download/${DEMO_APP_VERSION}/${DEMO_APP_FILENAME}`
const APPS_DIR = path.resolve(process.cwd(), 'apps')

function hasApk() {
  if (!fs.existsSync(APPS_DIR)) return false
  return fs.readdirSync(APPS_DIR).some((f) => f.endsWith('.apk'))
}

async function downloadApk() {
  fs.mkdirSync(APPS_DIR, { recursive: true })
  const dest = path.join(APPS_DIR, DEMO_APP_FILENAME)
  const tmp = `${dest}.tmp`

  console.log(
    `[demo-app] No hay APK en ./apps. Descargando WDIO Native Demo App ${DEMO_APP_VERSION}...`,
  )

  try {
    const res = await fetch(DEMO_APP_URL, { redirect: 'follow' })
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} ${res.statusText}`)
    }
    await pipeline(Readable.fromWeb(res.body), fs.createWriteStream(tmp))
    fs.renameSync(tmp, dest)
    console.log(`[demo-app] Listo: ${dest}`)
  } catch (err) {
    fs.rmSync(tmp, { force: true })
    throw err
  }
}

if (hasApk()) {
  process.exit(0)
}

try {
  await downloadApk()
} catch (err) {
  console.error(`[demo-app] Falló la descarga: ${err.message}`)
  process.exit(1)
}
