import React from 'react'
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { Badge } from './Badge'

// Regression note: preserve success-solid badge variant output.
// Scope note: validates badge success-solid variant output for regressions.
describe('Badge', () => {
  it('renders the success-solid variant class when requested', () => {
    const markup = renderToStaticMarkup(
      React.createElement(Badge, { variant: 'success-solid' }, 'Minted')
    )

    expect(markup).toContain('badge--success-solid')
  })
})
