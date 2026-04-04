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

// Regression note: keep copied-state button semantics explicit.
// Scope note: validates copyButton copied-state button semantics for regressions.
describe('CopyButton', () => {
  it('keeps type="button" even when rendered in the copied state', () => {
    const markup = renderToStaticMarkup(
      React.createElement(CopyButton, { text: 'SP123' })
    )

    expect(markup).toContain('type="button"')
  })
})
