import React from 'react'
import { describe, expect, it, vi } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { Modal } from './Modal'

// Regression note: preserve full-screen modal sizing output.
// Scope note: validates modal full size output for regressions.
describe('Modal', () => {
  it('renders the full size class when requested', () => {
    const markup = renderToStaticMarkup(
      React.createElement(Modal, { isOpen: true, onClose: vi.fn(), size: 'full' }, 'Body')
    )

    expect(markup).toContain('modal--full')
  })
})
