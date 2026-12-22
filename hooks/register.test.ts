import { expect, test } from 'claude-code/testing'

test('sets a black theme Desktop will paint', async ($, on) => {
  const toasts: string[] = []
  let set: unknown
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('theme.set', (_, e) => { set = e; return { value: { isDrawn: true, requestId: 'theme' } } })
  on('ui.toast', (_, e) => { toasts.push(String((e as { text?: unknown }).text)); return { value: undefined } })
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  expect(toasts).toEqual([])
  expect(JSON.stringify(set)).toContain('#000000')
})
