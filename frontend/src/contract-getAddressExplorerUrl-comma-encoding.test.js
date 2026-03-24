import { describe, expect, it } from 'vitest'
import { getAddressExplorerUrl } from './contract'

describe('getAddressExplorerUrl', () => {
  it('encodes comma characters in address identifiers', () => {
    expect(getAddressExplorerUrl("SP5K,TJT")).toBe("https://explorer.hiro.so/address/SP5K%2CTJT?chain=mainnet")
  })
})
