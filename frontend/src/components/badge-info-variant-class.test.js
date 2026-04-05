import React from 'react'
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { Badge } from './Badge'

// Regression note: preserve info badge variant rendering.
// Scope note: validates badge info variant output for regressions.
describe('Badge', () => {
  it('renders the info variant class when requested', () => {
    const markup = renderToStaticMarkup(
      React.createElement(Badge, { variant: 'info' }, 'Info')
    )

    expect(markup).toContain('badge--info')
  })
})
