import FormsPage from '../../pages/Sample/FormsPage-Sample'
import { step } from '../../utils/logger'

const TEXT = `automation ${Date.now()}`

describe('[#forms] Forms', () => {
  it('TC03 [XX-T03] - escribir texto en input y validar resultado', async () => {
    await step('Abrir pantalla de Forms', () => FormsPage.waitForScreenReady())
    await step(`Escribir "${TEXT}" en el input`, () =>
      FormsPage.enterText(TEXT),
    )
    await step('Validar que el texto se refleja en pantalla', async () => {
      await expect(FormsPage.textResult).toHaveText(TEXT)
    })
  })

  it('TC04 [XX-T04] - togglear switch y validar cambio de estado', async () => {
    await step('Abrir pantalla de Forms', () => FormsPage.waitForScreenReady())
    await step('Togglear switch', () => FormsPage.toggleSwitch())
    await step('Validar que el switch cambió de estado', async () => {
      await expect(FormsPage.switchResult).toBeDisplayed()
    })
  })

  it('TC05 [XX-T05] - seleccionar opción del dropdown', async () => {
    await step('Abrir pantalla de Forms', () => FormsPage.waitForScreenReady())
    const OPTION = 'webdriver.io is awesome'
    await step(`Seleccionar opción "${OPTION}"`, () =>
      FormsPage.selectDropdownOption(OPTION),
    )
    await step('Validar que la opción quedó seleccionada', async () => {
      await expect(FormsPage.dropdownSelected(OPTION)).toBeDisplayed()
    })
  })
})
