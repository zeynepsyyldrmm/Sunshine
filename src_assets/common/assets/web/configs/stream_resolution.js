/**
 * @file stream_resolution.js
 * @brief Client-side validation for the max_stream_resolution setting.
 *
 * Mirrors config::parse_stream_resolution() in src/config.cpp: an empty value
 * disables the cap; otherwise the value must be `<width>x<height>` with plain
 * decimal digits and both dimensions at least 2. Without this check the Web UI
 * saved malformed values silently and the server ignored them with only a log
 * warning, so the cap the user configured was never applied.
 */

const RESOLUTION_PATTERN = /^(\d+)x(\d+)$/u
const INT_MAX = 2147483647

/**
 * @brief Check whether a max_stream_resolution value will be accepted by the server.
 * @param {string|null|undefined} value Value entered in the Web UI.
 * @return {boolean} `true` when empty or a valid `<width>x<height>` string.
 */
export function isValidStreamResolution(value) {
  if (value === undefined || value === null || value === '') {
    return true
  }
  const match = RESOLUTION_PATTERN.exec(String(value))
  if (!match) {
    return false
  }
  const width = Number(match[1])
  const height = Number(match[2])
  return width >= 2 && height >= 2 && width <= INT_MAX && height <= INT_MAX
}
