import { describe, expect, it } from 'vitest'

import { isValidStreamResolution } from '../../src_assets/common/assets/web/configs/stream_resolution.js'

describe('isValidStreamResolution', () => {
  it.each(['', null, undefined, '2560x1440', '1920x1080', '2x2'])('accepts %j', value => {
    expect(isValidStreamResolution(value)).toBe(true)
  })

  // Same malformed inputs the server rejects in tests/unit/test_config.cpp
  it.each([
    '2560',
    '2560x',
    'x1440',
    '0x1440',
    '2560x0',
    '1x1440',
    '2560x1',
    '-2560x1440',
    '2560x1440x',
    '2560 x 1440',
    'widthxheight',
    '+2560x1440',
    '2560X1440',
    '99999999999x1440',
  ])('rejects %j', value => {
    expect(isValidStreamResolution(value)).toBe(false)
  })
})
