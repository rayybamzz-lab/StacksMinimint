import React from 'react'
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { Card } from './Card'

// Regression note: preserve non-interactive card accessibility output.
// Scope note: validates card omits aria-label without click support.
describe('Card', () => {
  it('does not render an aria-label when the card is not interactive', () => {
    const markup = renderToStaticMarkup(
      React.createElement(Card, { ariaLabel: 'Mint card' }, 'Body')
    )

    expect(markup).not.toContain('aria-label=')
  })
})
