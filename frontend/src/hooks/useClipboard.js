/**
 * useClipboard hook for copying text to the clipboard.
 * 
 * Provides a simple interface for clipboard operations with
 * visual feedback on copy success. Handles permission requests.
 * 
 * @module useClipboard
 */
import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * A custom hook for copying text to the clipboard with status feedback.
 * @param {number} timeout - Delay in milliseconds before resetting the copied status.
 * @returns {Object} { copied, copy, error, reset }
 */
export function useClipboard(timeout = 2000) {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(null);
  const timerRef = useRef(null);

  // Clear any existing timer
  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  // Reset copied state immediately
  const reset = useCallback(() => {
    clearTimer();
    setCopied(false);
    setError(null);
  }, [clearTimer]);

  const copy = useCallback(async (text) => {
    if (text === null || text === undefined) return;
    const value = String(text);
    setError(null);

    // Clear any existing timer before starting a new copy operation
    clearTimer();

    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        if (typeof document === 'undefined') {
          throw new Error('Clipboard is not available in this environment');
        }
        const textarea = document.createElement('textarea');
        textarea.value = value;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'absolute';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setError(null);
      timerRef.current = setTimeout(() => setCopied(false), timeout);
    } catch (err) {
      console.error('Failed to copy text: ', err);
      setError(err);
      setCopied(false);
    }
  }, [timeout, clearTimer]);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      clearTimer();
    };
  }, [clearTimer]);

  return { copied, copy, error, reset };
}

export default useClipboard;
