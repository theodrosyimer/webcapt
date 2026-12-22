import { describe, expect, it } from 'vitest'

import { chromeBrowser, closeBrowser, findChrome, getChromeBrowser } from './find-chrome.js'

describe('Chrome Finding', () => {
  it('should work with real file system (integration test)', () => {
    // This test runs against the actual file system
    // It will pass if Chrome is installed, skip if not
    try {
      const chromePath = findChrome() // Uses real file checker
      expect(typeof chromePath).toBe('string')
      expect(chromePath.length).toBeGreaterThan(0)
    } catch (error) {
      // Chrome not installed - that's okay for CI environments
      expect(error).toBeInstanceOf(Error)
      expect(error).toMatchObject({ message: expect.stringContaining('Chrome not found') })
    }
  })

  describe('Manage Chrome Browser', () => {
    it('should launch Chrome', async () => {
      await getChromeBrowser()
      expect(chromeBrowser).toBeDefined()
    })

    it('should close Chrome', async () => {
      expect(chromeBrowser).toBeDefined()
      await closeBrowser()
      expect(chromeBrowser).toBeNull()
    })
  })
})
