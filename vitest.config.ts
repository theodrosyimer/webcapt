import { configDefaults, coverageConfigDefaults, defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    testTimeout: 40000,
    hookTimeout: 40000,
    reporters: ['default', 'html'],
    coverage: {
      provider: 'v8',
      reportsDirectory: './coverage',
      exclude: [...coverageConfigDefaults.exclude, '.vitest', './src/index.ts'],
    },
    include: ['**/*.test.ts'],
    exclude: [...configDefaults.exclude, 'coverage'],
  },
})
