import React from 'react'
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { Card } from './Card'

// Regression note: preserve no-padding card layout output.
// Scope note: validates card none padding output for regressions.
describe('Card', () => {
  it('renders the none padding class when requested', () => {
    const markup = renderToStaticMarkup(
      React.createElement(Card, { padding: 'none' }, 'Body')
    )

    expect(markup).toContain('card--padding-none')
  })
})
