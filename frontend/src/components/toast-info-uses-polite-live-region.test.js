import React from 'react'
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { Toast } from './Toast'

// Regression note: preserve informational toast polite live region semantics.
// Scope note: validates toast info live region semantics for regressions.
describe('Toast', () => {
  it('uses a polite live region for informational toasts', () => {
    const markup = renderToStaticMarkup(
      React.createElement(Toast, { type: 'info', message: 'Heads up' })
    )

    expect(markup).toContain('aria-live="polite"')
  })
})
