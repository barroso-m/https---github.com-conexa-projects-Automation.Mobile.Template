import { BasePage } from '../BasePage'
import { FormsLocators } from '../../locators/forms.locators'

class FormsPage extends BasePage {
  private get loc() {
    return driver.isIOS ? FormsLocators.ios : FormsLocators.android
  }

  get tabForms() {
    return $(this.loc.tabForms)
  }
  get inputText() {
    return $(this.loc.inputText)
  }
  get textResult() {
    return $(this.loc.textResult)
  }
  get switchToggle() {
    return $(this.loc.switchToggle)
  }
  get switchResult() {
    return $(this.loc.switchResult)
  }
  get dropdown() {
    return $(this.loc.dropdown)
  }

  dropdownOption(text: string) {
    return $(this.loc.dropdownOptionByText(text))
  }

  dropdownSelected(text: string) {
    return $(this.loc.dropdownSelectedByText(text))
  }

  async waitForScreenReady(): Promise<void> {
    await this.tap(this.tabForms)
    await this.waitForElement(this.inputText, 30000)
  }

  async enterText(text: string): Promise<void> {
    await this.setValue(this.inputText, text)
    await driver.hideKeyboard?.().catch(() => {})
  }

  async toggleSwitch(): Promise<void> {
    await this.tap(this.switchToggle)
  }

  async selectDropdownOption(text: string): Promise<void> {
    await this.tap(this.dropdown)
    const option = this.dropdownOption(text)
    await this.waitForElement(option, 10000)
    await this.tap(option)
  }
}

export default new FormsPage()
