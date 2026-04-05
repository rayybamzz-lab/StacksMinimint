import React from 'react'
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { Badge } from './Badge'

// Regression note: preserve warning badge variant rendering.
// Scope note: validates badge warning variant output for regressions.
describe('Badge', () => {
  it('renders the warning variant class when requested', () => {
    const markup = renderToStaticMarkup(
      React.createElement(Badge, { variant: 'warning' }, 'Warn')
    )

    expect(markup).toContain('badge--warning')
  })
})
