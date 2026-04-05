import React from 'react'
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { Card } from './Card'

// Regression note: preserve gradient card variant output.
// Scope note: validates card gradient variant output for regressions.
describe('Card', () => {
  it('renders the gradient variant class when requested', () => {
    const markup = renderToStaticMarkup(
      React.createElement(Card, { variant: 'gradient' }, 'Mint')
    )

    expect(markup).toContain('card--gradient')
  })
})
