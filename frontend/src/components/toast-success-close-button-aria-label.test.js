import React from 'react'
import { describe, expect, it, vi } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { Toast } from './Toast'

// Regression note: preserve success toast dismiss labeling.
// Scope note: validates toast success dismiss labeling for regressions.
describe('Toast', () => {
  it('uses the success-specific dismiss aria label when close support is enabled', () => {
    const markup = renderToStaticMarkup(
      React.createElement(Toast, { type: 'success', message: 'Minted', onClose: vi.fn() })
    )

    expect(markup).toContain('Dismiss success notification')
  })
})
