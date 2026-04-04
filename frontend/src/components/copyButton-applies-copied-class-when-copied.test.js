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

// Regression note: keep copied-state class output explicit.
// Scope note: validates copyButton copied-state class output for regressions.
describe('CopyButton', () => {
  it('adds the copied modifier class when the clipboard hook is copied', () => {
    const markup = renderToStaticMarkup(
      React.createElement(CopyButton, { text: 'SP123' })
    )

    expect(markup).toContain('copy-btn copy-btn--copied')
  })
})
