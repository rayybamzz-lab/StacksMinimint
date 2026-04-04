import React from 'react'
import { describe, expect, it, vi } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'

vi.mock('../hooks', () => ({
  useClipboard: () => ({
    copied: true,
    copy: vi.fn()
  })
}))

import { CopyButton } from './CopyButton'

// Regression note: keep copied-state aria labeling explicit.
// Scope note: validates copyButton copied-state aria labeling for regressions.
describe('CopyButton', () => {
  it('uses the success label for aria-label when copied', () => {
    const markup = renderToStaticMarkup(
      React.createElement(CopyButton, { text: 'SP123', successLabel: 'Copied now' })
    )

    expect(markup).toContain('aria-label="Copied now"')
  })
})
