import js from '@eslint/js'

export default [
  js.configs.recommended,
  {
    files: ['desktop/src/**/*.js', 'scripts/**/*.mjs', 'tests/js/**/*.js'],
    languageOptions: {
      ecmaVersion: 2025,
      sourceType: 'module',
      globals: {
        console: 'readonly',
        fetch: 'readonly',
        document: 'readonly',
        window: 'readonly',
        process: 'readonly',
        Buffer: 'readonly',
        URL: 'readonly',
        URLSearchParams: 'readonly',
        Intl: 'readonly',
        setTimeout: 'readonly',
        clearTimeout: 'readonly',
      },
    },
    rules: {
      'no-unused-vars': 'warn',
      'no-undef': 'error',
    },
  },
]
