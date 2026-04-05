import React from 'react'
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { Spinner } from './Spinner'

// Regression note: preserve white spinner tone output.
// Scope note: validates spinner white tone output for regressions.
describe('Spinner', () => {
  it('renders the white tone class when requested', () => {
    const markup = renderToStaticMarkup(
      React.createElement(Spinner, { tone: 'white' })
    )

    expect(markup).toContain('spinner--white')
  })
})
