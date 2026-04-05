import React from 'react'
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { Badge } from './Badge'

// Regression note: preserve small badge sizing output.
// Scope note: validates badge small size output for regressions.
describe('Badge', () => {
  it('renders the small size class when requested', () => {
    const markup = renderToStaticMarkup(
      React.createElement(Badge, { size: 'small' }, 'Tiny')
    )

    expect(markup).toContain('badge--small')
  })
})
