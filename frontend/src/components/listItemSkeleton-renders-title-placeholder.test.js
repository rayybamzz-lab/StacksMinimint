import React from 'react'
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { ListItemSkeleton } from './LoadingSkeleton'

// Regression note: preserve ListItemSkeleton title placeholder output.
// Scope note: validates ListItemSkeleton title placeholder output for regressions.
describe('ListItemSkeleton', () => {
  it('renders a title skeleton in the list item content area', () => {
    const markup = renderToStaticMarkup(React.createElement(ListItemSkeleton))
    expect(markup).toContain('skeleton skeleton--title')
  })
})
