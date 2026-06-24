import { BasePage } from '../BasePage'
import { LoginLocators } from '../../locators/login.locators'

class LoginPage extends BasePage {
  private get loc() {
    return driver.isIOS ? LoginLocators.ios : LoginLocators.android
  }

  get tabLogin() {
    return $(this.loc.tabLogin)
  }
  get inputEmail() {
    return $(this.loc.inputEmail)
  }
  get inputPassword() {
    return $(this.loc.inputPassword)
  }
  get btnSubmitLogin() {
    return $(this.loc.btnSubmitLogin)
  }
  get errorMessage() {
    return $(this.loc.errorMessage)
  }
  get alertTitle() {
    return $(this.loc.alertTitle)
  }
  get alertOkButton() {
    return $(this.loc.alertOkButton)
  }

  async waitForScreenReady(): Promise<void> {
    await this.tap(this.tabLogin)
    await this.waitForElement(this.inputEmail, 30000)
  }

  async login(email: string, password: string): Promise<void> {
    await this.waitForElement(this.inputEmail)
    await this.setValue(this.inputEmail, email)
    await this.setValue(this.inputPassword, password)
    await this.tap(this.btnSubmitLogin)
  }

  async tapAlertOk(): Promise<void> {
    await this.waitForElement(this.alertOkButton)
    await this.tap(this.alertOkButton)
  }
}

export default new LoginPage()
