import React from 'react'
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { Footer } from './Footer'

// Regression note: preserve footer GitHub resource link.
// Scope note: validates footer GitHub link output for regressions.
describe('Footer', () => {
  it('renders the GitHub resource link', () => {
    const markup = renderToStaticMarkup(React.createElement(Footer))

    expect(markup).toContain('https://github.com/AdekunleBamz/StacksMinimint')
    expect(markup).toContain('GitHub')
  })
})
