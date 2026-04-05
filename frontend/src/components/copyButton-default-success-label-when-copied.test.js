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

// Regression note: preserve default copied-state label rendering.
// Scope note: validates copyButton default copied-state label output.
describe('CopyButton', () => {
  it('renders the default success label when copied state is active', () => {
    const markup = renderToStaticMarkup(
      React.createElement(CopyButton, { text: 'SP123' })
    )

    expect(markup).toContain('<span>Copied!</span>')
  })
})
