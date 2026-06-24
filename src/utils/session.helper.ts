type Displayable = { isDisplayed: () => Promise<boolean> }

export async function ensureScreenReady(options: {
  anchor: () => Displayable
  screenName?: string
  timeoutMs?: number
  onReady?: () => Promise<void>
}): Promise<void> {
  const {
    anchor,
    screenName = 'la pantalla esperada',
    timeoutMs = 30000,
    onReady,
  } = options

  await browser.waitUntil(
    async () =>
      anchor()
        .isDisplayed()
        .catch(() => false),
    {
      timeout: timeoutMs,
      interval: 500,
      timeoutMsg: `No se encontró ${screenName} después de ${timeoutMs}ms`,
    },
  )

  if (onReady) await onReady()
}
