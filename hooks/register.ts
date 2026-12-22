import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Pure black, dark mode only. No backdrop, no scene, no style: nothing moves.
const { theme, problems } = makeColors({
  label: 'Pure black',
  only: 'dark',
  roles: { accent: '#6b9eff', danger: '#ff6b6b', success: '#5fd38d', warning: '#e0b252', pro: '#b48cff' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#000000',
        'surface-1': '#000000',
        'surface-2': '#050505',
        'surface-3': '#0a0a0a',
        'text-primary': '#d4d4d4',
        'text-secondary': '#b0b0b0',
        'text-muted': '#8c8c8c',
      },
    },
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    await $.theme.set(LOOK)
    return next(e)
  })
}
