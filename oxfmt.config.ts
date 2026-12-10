import { oxfmtConfig } from '@thyi/oxc-config/oxfmt'
import { defineConfig } from 'oxfmt'

export default defineConfig({
  ...oxfmtConfig,
  // oxfmt skips what .gitignore lists, as Prettier did here (`--ignore-path .gitignore`, which
  // replaced .prettierignore): only what git tracks and no formatter owns is listed. release-it
  // writes CHANGELOG.md in a form the format check refuses.
  ignorePatterns: ['.specstory/*', 'CHANGELOG.md', 'pnpm-lock.yaml', 'npm-lock.json', 'yarn.lock'],
})
