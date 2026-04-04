import React from 'react'
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { LoadingSkeleton } from './LoadingSkeleton'

// Regression note: keep custom skeleton class output explicit.
// Scope note: validates loadingSkeleton custom class output for regressions.
describe('LoadingSkeleton', () => {
  it('appends the provided custom class name to the skeleton block', () => {
    const markup = renderToStaticMarkup(
      React.createElement(LoadingSkeleton, { className: 'u-glow' })
    )

    expect(markup).toContain('u-glow')
  })
})
