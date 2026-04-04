import React from 'react'
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { ListItemSkeleton } from './LoadingSkeleton'

// Regression note: preserve ListItemSkeleton text placeholder output.
// Scope note: validates ListItemSkeleton text placeholder output for regressions.
describe('ListItemSkeleton', () => {
  it('renders a text skeleton beneath the title placeholder', () => {
    const markup = renderToStaticMarkup(React.createElement(ListItemSkeleton))
    expect(markup.match(/skeleton skeleton--text/g)?.length).toBe(1)
  })
})
