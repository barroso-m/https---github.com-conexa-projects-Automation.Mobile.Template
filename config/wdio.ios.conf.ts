import fs from 'fs'
import path from 'path'
import { config as sharedConfig } from './wdio.shared.conf'

const APPS_DIR = path.resolve('./apps')
const ipas = fs.existsSync(APPS_DIR)
  ? fs
      .readdirSync(APPS_DIR)
      .filter((f) => f.endsWith('.ipa') || f.endsWith('.app'))
  : []

if (ipas.length === 0) {
  throw new Error(
    'No hay ningún .ipa/.app en ./apps. Copiá el binario antes de correr los tests.',
  )
}
const APP_PATH = path.resolve(APPS_DIR, ipas[0])

export const config: Record<string, any> = {
  ...sharedConfig,
  port: 4723,
  services: [
    [
      'appium',
      {
        args: {
          relaxedSecurity: true,
          log: path.resolve('./logs/appium-ios.log'),
        },
        command: 'appium',
      },
    ],
  ],
  capabilities: [
    {
      platformName: 'iOS',
      'appium:automationName': 'XCUITest',
      'appium:deviceName': process.env.APPIUM_DEVICE_NAME || 'iPhone 15',
      'appium:platformVersion': '17.0',
      'appium:app': APP_PATH,
      'appium:noReset': false,
      'appium:newCommandTimeout': 240,
      'appium:wdaLaunchTimeout': 120000,
    },
  ],
}
