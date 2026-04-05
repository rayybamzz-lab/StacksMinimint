import React from 'react'
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { ProgressBar } from './ProgressBar'

// Regression note: preserve large progress bar sizing output.
// Scope note: validates progressBar large size output for regressions.
describe('ProgressBar', () => {
  it('renders the large size class when requested', () => {
    const markup = renderToStaticMarkup(
      React.createElement(ProgressBar, { value: 20, size: 'large' })
    )

    expect(markup).toContain('progress--large')
  })
})
