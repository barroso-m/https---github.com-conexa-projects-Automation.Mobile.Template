import { config as iosConfig } from './wdio.ios.conf'

export const config: Record<string, any> = {
  ...iosConfig,
  capabilities: iosConfig.capabilities.map((cap: Record<string, any>) => ({
    ...cap,
    'appium:isHeadless': true,
  })),
}
