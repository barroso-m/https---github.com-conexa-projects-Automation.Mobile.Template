import WebViewPage from '../../pages/Sample/WebViewPage-Sample'
import { step } from '../../utils/logger'

describe('[#webview] WebView', () => {
  it('TC06 [XX-T06] - abrir WebView, cambiar contexto y validar contenido', async () => {
    await step('Abrir pantalla WebView', () => WebViewPage.openWebView())
    await step('Cambiar al contexto WebView', () =>
      WebViewPage.waitForWebContext(),
    )
    await step('Validar que existe contenido HTML', async () => {
      await expect(WebViewPage.webTitle).toBeDisplayed()
    })
    await step('Volver al contexto nativo', () => WebViewPage.goBackToNative())
  })
})
