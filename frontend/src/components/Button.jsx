/**
 * Button component for consistent interaction patterns.
 * 
 * Supports various variants, sizes, and states with framer-motion animations.
 * 
 * @module Button
 */

import PropTypes from 'prop-types'
import { motion } from 'framer-motion'
import './Button.css'

export function Button({ 
  children, 
  variant = 'primary', 
  size = 'medium', 
  isLoading = false,
  isDisabled = false,
  onClick,
  type = 'button',
  className = '',
  icon,
  ...props 
}) {
  const isDisabledOrLoading = isDisabled || isLoading

  return (
    <motion.button
      whileHover={isDisabledOrLoading ? {} : { scale: 1.02 }}
      whileTap={isDisabledOrLoading ? {} : { scale: 0.98 }}
      type={type}
      className={`btn btn--${variant} btn--${size} ${isLoading ? 'btn--loading' : ''} ${className}`}
      onClick={onClick}
      disabled={isDisabledOrLoading}
      {...props}
    >
      {icon && <span className="btn__icon" aria-hidden="true">{icon}</span>}
      <span className="btn__content">{children}</span>
      {isLoading && <span className="btn__loader" aria-hidden="true">...</span>}
    </motion.button>
  )
}

Button.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['primary', 'secondary', 'outline', 'ghost', 'danger']),
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  isLoading: PropTypes.bool,
  isDisabled: PropTypes.bool,
  onClick: PropTypes.func,
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  className: PropTypes.string,
  icon: PropTypes.node
}
