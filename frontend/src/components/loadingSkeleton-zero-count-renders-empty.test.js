import React from 'react'
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { LoadingSkeleton } from './LoadingSkeleton'

// Regression note: preserve zero-count skeleton behavior.
// Scope note: validates loadingSkeleton zero-count output for regressions.
describe('LoadingSkeleton', () => {
  it('renders no placeholder nodes when count is zero', () => {
    const markup = renderToStaticMarkup(
      React.createElement(LoadingSkeleton, { count: 0 })
    )

    expect(markup).toBe('')
  })
})
