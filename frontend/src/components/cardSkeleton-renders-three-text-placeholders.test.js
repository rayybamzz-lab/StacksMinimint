import React from 'react'
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { CardSkeleton } from './LoadingSkeleton'

// Regression note: preserve CardSkeleton text placeholder count.
// Scope note: validates CardSkeleton text placeholder count for regressions.
describe('CardSkeleton', () => {
  it('renders three text skeleton rows in the card body', () => {
    const markup = renderToStaticMarkup(React.createElement(CardSkeleton))
    expect(markup.match(/skeleton skeleton--text/g)?.length).toBe(3)
  })
})
