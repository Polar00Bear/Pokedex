import js from '@eslint/js'
import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import globals from 'globals'

export default defineConfig([
  globalIgnores(['.next/**', 'out/**', 'next-env.d.ts']),
  ...nextVitals,
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    rules: {
      // PokeAPI images are already small static PNGs served from their CDN.
      '@next/next/no-img-element': 'off',
    },
  },
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser, ...globals.node },
    },
    rules: {
      ...js.configs.recommended.rules,
      '@next/next/no-img-element': 'off',
    },
  },
])
