const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
  {
    ignores: ['node_modules/**', 'coverage/**', 'data/**']
  },
  js.configs.recommended,
  {
    files: ['**/*.{js,cjs}'],
    languageOptions: { ecmaVersion: 2022 },
    rules: {
      'no-trailing-spaces': 'warn',
      'no-multiple-empty-lines': ['warn', {
        max: 2,
        maxEOF: 1
      }],
      'eol-last': ['warn', 'always']
    }
  },
  {
    files: ['**/*.{js,cjs}'],
    ignores: ['public/**'],
    languageOptions: {
      sourceType: 'commonjs',
      globals: globals.node
    }
  },
  {
    files: ['public/**/*.js'],
    languageOptions: {
      sourceType: 'script',
      globals: globals.browser
    }
  },
  {
    files: ['**/*.test.js', '**/*.spec.js', 'tests/**/*.js'],
    languageOptions: {
      globals: { ...globals.node, ...globals.jest }
    }
  },
  {
  files: ['tests/frontend.test.js'],
  languageOptions: {
    globals: globals.browser
  }
}
];
