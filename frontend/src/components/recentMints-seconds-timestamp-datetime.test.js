import React from 'react'
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { RecentMints } from './RecentMints'

// Regression note: preserve second-based timestamp normalization.
// Scope note: validates recentMints second timestamp dateTime output.
describe('RecentMints', () => {
  it('converts second-based timestamps into ISO dateTime values', () => {
    const markup = renderToStaticMarkup(
      React.createElement(RecentMints, {
        items: [{ tokenId: 7, timestamp: 1710000000, address: 'SP123', txId: '0xabc123' }]
      })
    )

    expect(markup).toContain('dateTime="2024-03-09T16:00:00.000Z"')
  })
})
