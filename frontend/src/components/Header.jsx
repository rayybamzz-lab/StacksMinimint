/**
 * Header component displaying branding and wallet connection controls.
 * 
 * Shows network status, wallet address with copy functionality, and
 * connect/disconnect actions. Integrates with the Stacks wallet hooks.
 * 
 * @module Header
 */

import { useCallback } from 'react'
import PropTypes from 'prop-types'
import { motion } from 'framer-motion'
import { useClipboard } from '../hooks'
import './Header.css'

import logo from '../assets/logo.png'
import { formatAddress } from '../utils/collection'
import { NETWORK } from '../constants'

export function Header({ account, onConnect, onDisconnect, isConnecting, showToast }) {
  const { copied, copy } = useClipboard()
  const chainName = NETWORK === 'mainnet' ? 'Stacks Mainnet' : 'Stacks Testnet'

  const handleCopy = useCallback(() => {
    if (account) {
      copy(account)
      if (showToast) {
        showToast('Wallet address copied to clipboard!', 'success')
      }
    }
  }, [account, copy, showToast])

  return (
    <header className="header">
      <div className="header__brand">
        <img src={logo} alt="StacksMinimint Logo" className="header__logo" />
        <span className="header__title">StacksMinimint</span>
      </div>

      <div className="header__wallet">
        {account ? (
          <>
            <span className="header__chain">{chainName}</span>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              className="header__address-wrapper"
              onClick={handleCopy}
              title={account}
              aria-label="Copy wallet address"
            >
              <span className="header__address-label">Wallet</span>
              <span className="header__address" aria-hidden="true">{formatAddress(account)}</span>
              <span className="header__copy-hint" aria-hidden="true">Copy</span>
              {copied && <span className="header__copied-toast" role="status" aria-live="polite">Copied!</span>}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="button"
              className="header__btn header__btn--disconnect"
              onClick={onDisconnect}
              aria-label="Disconnect wallet"
            >
              Disconnect
            </motion.button>
          </>
        ) : (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="button"
            className="header__btn header__btn--connect"
            onClick={onConnect}
            disabled={isConnecting}
            aria-busy={isConnecting}
            title={isConnecting ? 'Connecting wallet' : 'Connect wallet'}
            aria-label={isConnecting ? 'Connecting wallet' : 'Connect wallet'}
          >
            {isConnecting ? 'Connecting...' : 'Connect Wallet'}
          </motion.button>
        )}
      </div>
    </header>
  )
}

Header.propTypes = {
  account: PropTypes.string,
  onConnect: PropTypes.func.isRequired,
  onDisconnect: PropTypes.func.isRequired,
  isConnecting: PropTypes.bool,
  showToast: PropTypes.func
}
