import React from 'react'
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { CardSkeleton } from './LoadingSkeleton'

// Regression note: preserve CardSkeleton wrapper structure.
// Scope note: validates CardSkeleton wrapper structure for regressions.
describe('CardSkeleton', () => {
  it('renders the card skeleton wrapper class', () => {
    const markup = renderToStaticMarkup(React.createElement(CardSkeleton))
    expect(markup).toContain('class="skeleton-card"')
  })
})
