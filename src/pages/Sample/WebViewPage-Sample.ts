import { BasePage } from '../BasePage'
import { WebViewLocators } from '../../locators/webview.locators'

class WebViewPage extends BasePage {
  private get loc() {
    return driver.isIOS ? WebViewLocators.ios : WebViewLocators.android
  }

  get tabWebView() {
    return $(this.loc.tabWebView)
  }

  get webTitle() {
    return $(WebViewLocators.web.title)
  }

  async openWebView(): Promise<void> {
    await this.tap(this.tabWebView)
  }

  async waitForWebContext(): Promise<string> {
    return this.switchToWebView()
  }

  async goBackToNative(): Promise<void> {
    return this.switchToNative()
  }
}

export default new WebViewPage()
