import React from 'react'
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { RecentMints } from './RecentMints'

// Regression note: preserve pending mint explorer labeling.
// Scope note: validates recentMints pending explorer label output.
describe('RecentMints', () => {
  it('uses the submitted label when a transaction exists before token assignment', () => {
    const markup = renderToStaticMarkup(
      React.createElement(RecentMints, {
        items: [{ tokenId: null, timestamp: 1710000000, address: 'SP123', txId: '0xabc123' }]
      })
    )

    expect(markup).toContain('Submitted ↗')
    expect(markup).toContain('View submitted transaction on Explorer')
  })
})
