import React from 'react'
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { Toast } from './Toast'

// Regression note: preserve error toast assertive live region semantics.
// Scope note: validates toast error live region semantics for regressions.
describe('Toast', () => {
  it('uses an assertive live region for error toasts', () => {
    const markup = renderToStaticMarkup(
      React.createElement(Toast, { type: 'error', message: 'Failed' })
    )

    expect(markup).toContain('aria-live="assertive"')
  })
})
