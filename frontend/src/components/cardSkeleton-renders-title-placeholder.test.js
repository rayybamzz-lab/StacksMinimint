import React from 'react'
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { CardSkeleton } from './LoadingSkeleton'

// Regression note: preserve CardSkeleton title placeholder output.
// Scope note: validates CardSkeleton title placeholder output for regressions.
describe('CardSkeleton', () => {
  it('renders a title skeleton inside the card body', () => {
    const markup = renderToStaticMarkup(React.createElement(CardSkeleton))
    expect(markup).toContain('skeleton skeleton--title')
  })
})
