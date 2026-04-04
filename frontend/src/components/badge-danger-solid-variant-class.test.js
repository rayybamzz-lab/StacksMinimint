import React from 'react'
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { Badge } from './Badge'

// Regression note: preserve danger-solid badge variant output.
// Scope note: validates badge danger-solid variant output for regressions.
describe('Badge', () => {
  it('renders the danger-solid variant class when requested', () => {
    const markup = renderToStaticMarkup(
      React.createElement(Badge, { variant: 'danger-solid' }, 'Sold out')
    )

    expect(markup).toContain('badge--danger-solid')
  })
})
