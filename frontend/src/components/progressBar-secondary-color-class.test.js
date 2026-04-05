import React from 'react'
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { ProgressBar } from './ProgressBar'

// Regression note: preserve secondary progress fill styling.
// Scope note: validates progressBar secondary color output for regressions.
describe('ProgressBar', () => {
  it('renders the secondary fill class when requested', () => {
    const markup = renderToStaticMarkup(
      React.createElement(ProgressBar, { value: 20, color: 'secondary' })
    )

    expect(markup).toContain('progress__fill--secondary')
  })
})
