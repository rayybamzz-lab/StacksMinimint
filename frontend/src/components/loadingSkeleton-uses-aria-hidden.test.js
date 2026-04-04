import React from 'react'
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { LoadingSkeleton } from './LoadingSkeleton'

// Regression note: preserve skeleton accessibility hiding semantics.
// Scope note: validates loadingSkeleton accessibility hiding semantics for regressions.
describe('LoadingSkeleton', () => {
  it('marks placeholder blocks as aria-hidden', () => {
    const markup = renderToStaticMarkup(
      React.createElement(LoadingSkeleton)
    )

    expect(markup).toContain('aria-hidden="true"')
  })
})
