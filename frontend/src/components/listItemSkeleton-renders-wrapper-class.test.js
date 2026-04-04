import React from 'react'
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { ListItemSkeleton } from './LoadingSkeleton'

// Regression note: preserve ListItemSkeleton wrapper structure.
// Scope note: validates ListItemSkeleton wrapper structure for regressions.
describe('ListItemSkeleton', () => {
  it('renders the list item skeleton wrapper class', () => {
    const markup = renderToStaticMarkup(React.createElement(ListItemSkeleton))
    expect(markup).toContain('class="skeleton-list-item"')
  })
})
