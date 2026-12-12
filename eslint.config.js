const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
  {
    ignores: ['coverage/**', '.nyc_output/**'],
  },
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: {
        ...globals.node,
        ...globals.mocha,
      },
    },
    rules: {
      /* Check variables but not function arguments. */
      'eol-last': 2,
      'linebreak-style': ['error', 'unix'],
      'no-multiple-empty-lines': 1,
      'no-trailing-spaces': 2,
      'no-unused-vars': ['error', {args: 'none', caughtErrors: 'none'}],
      'no-useless-assignment': 'off',
      'no-var': 'error',
      'prefer-const': 'error',
      'preserve-caught-error': 'off',
      'require-atomic-updates': 'off',
      'space-infix-ops': 'error',
      'space-in-parens': ['error', 'never'],
      'strict': ['error', 'never'],
    },
  },
  {
    files: ['test/**/*.js'],
    languageOptions: {
      globals: {expect: 'readonly'},
    },
  },
];
