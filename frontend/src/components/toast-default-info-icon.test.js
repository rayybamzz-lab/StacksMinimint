import React from 'react'
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { Toast } from './Toast'

// Regression note: preserve default info toast iconography.
// Scope note: validates toast default info icon output for regressions.
describe('Toast', () => {
  it('renders the info icon by default', () => {
    const markup = renderToStaticMarkup(
      React.createElement(Toast, { message: 'Heads up' })
    )

    expect(markup).toContain('ℹ')
  })
})
