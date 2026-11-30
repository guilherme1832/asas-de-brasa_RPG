export default [{
  files: ['js/**/*.js', 'tests/**/*.js'],
  languageOptions: { ecmaVersion: 'latest', sourceType: 'module', globals: { console: 'readonly', document: 'readonly', window: 'readonly', globalThis: 'readonly', FormData: 'readonly' } },
  rules: { 'no-unused-vars': ['error', { argsIgnorePattern: '^_' }], 'no-undef': 'error', 'no-var': 'error', eqeqeq: ['error', 'always'], curly: ['error', 'all'], semi: ['error', 'always'] }
}];
