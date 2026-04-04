import React from 'react'
import { describe, expect, it, vi } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { Toast } from './Toast'

// Regression note: preserve warning toast dismiss labeling.
// Scope note: validates toast warning dismiss labeling for regressions.
describe('Toast', () => {
  it('uses the warning-specific dismiss aria label when close support is enabled', () => {
    const markup = renderToStaticMarkup(
      React.createElement(Toast, { type: 'warning', message: 'Careful', onClose: vi.fn() })
    )

    expect(markup).toContain('Dismiss warning notification')
  })
})
