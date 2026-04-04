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

// Regression note: keep copied-state label rendering explicit.
// Scope note: validates copyButton copied-state label rendering for regressions.
describe('CopyButton', () => {
  it('renders the success label when the clipboard hook reports copied', () => {
    const markup = renderToStaticMarkup(
      React.createElement(CopyButton, { text: 'SP123', successLabel: 'Done!' })
    )

    expect(markup).toContain('<span>Done!</span>')
  })
})
