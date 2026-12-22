import { describe, expect, it } from 'vitest'

import { findChrome } from './find-chrome.js'
import { inMemoryFs } from './fs.js'

describe('Chrome Finding', () => {
  it('should find Chrome on macOS', () => {
    const macOSPath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
    const fileChecker = inMemoryFs([macOSPath])

    const chromePath = findChrome(fileChecker)
    expect(chromePath).toBe(macOSPath)
  })

  it('should find Chrome on Linux', () => {
    const linuxPath = '/usr/bin/google-chrome'
    const fileChecker = inMemoryFs([linuxPath])

    const chromePath = findChrome(fileChecker)
    expect(chromePath).toBe(linuxPath)
  })

  it('should find Chrome on Windows', () => {
    const windowsPath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
    const fileChecker = inMemoryFs([windowsPath])

    const chromePath = findChrome(fileChecker)
    expect(chromePath).toBe(windowsPath)
  })

  it('should throw error when Chrome is not found', () => {
    const fileChecker = inMemoryFs([]) // No Chrome found

    expect(() => findChrome(fileChecker)).toThrow('Chrome not found. Please install Google Chrome.')
  })

  it('should prioritize paths in correct order', () => {
    const macOSPath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
    const linuxPath = '/usr/bin/google-chrome'

    // Both exist, should return first one (macOS)
    const fileChecker = inMemoryFs([macOSPath, linuxPath])

    const chromePath = findChrome(fileChecker)
    expect(chromePath).toBe(macOSPath)
  })
})
