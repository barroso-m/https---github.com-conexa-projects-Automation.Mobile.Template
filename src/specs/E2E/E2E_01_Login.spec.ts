import LoginPage from '../../pages/Sample/LoginPage-Sample'
import { ensureScreenReady } from '../../utils/session.helper'
import { step } from '../../utils/logger'

const EMAIL = process.env.TEST_EMAIL!
const PASSWORD = process.env.TEST_PASSWORD!

const openLoginScreen = () =>
  ensureScreenReady({
    anchor: () => LoginPage.tabLogin,
    screenName: 'pantalla de Login',
    onReady: () => LoginPage.waitForScreenReady(),
  })

describe('[#login] Login', () => {
  it('TC01 [XX-T01] - login con email inválido muestra mensaje de error', async () => {
    await step('Abrir pantalla de Login', () => openLoginScreen())
    await step('Intentar login con email inválido', () =>
      LoginPage.login('no-es-un-email', PASSWORD),
    )
    await step('Validar mensaje de error', async () => {
      await expect(LoginPage.errorMessage).toBeDisplayed()
      await expect(LoginPage.errorMessage).toHaveText(
        'Please enter a valid email address',
      )
    })
  })

  it('TC02 [XX-T02] - login con credenciales válidas muestra alerta de éxito', async () => {
    await step('Abrir pantalla de Login', () => openLoginScreen())
    await step('Login con credenciales válidas', () =>
      LoginPage.login(EMAIL, PASSWORD),
    )
    await step('Validar alerta de éxito', async () => {
      await expect(LoginPage.alertTitle).toBeDisplayed()
      await expect(LoginPage.alertTitle).toHaveText('Success')
    })
    await step('Click en OK', () => LoginPage.tapAlertOk())
  })
})
