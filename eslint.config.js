// Formatting is left to Prettier
import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'
import globals from 'globals'

// Warnings of the Vue recommended set become errors
const isWarning = (level) => {
  const severity = Array.isArray(level) ? level[0] : level
  return severity === 'warn' || severity === 1
}
const vueWarningsAsErrors = Object.fromEntries(
  pluginVue.configs['flat/recommended']
    .flatMap((config) => Object.entries(config.rules || {}))
    .filter(([, level]) => isWarning(level))
    .map(([name, level]) => [name, Array.isArray(level) ? ['error', ...level.slice(1)] : 'error']),
)
// A plugin version that writes its severities differently would silently disable this conversion
if (!Object.keys(vueWarningsAsErrors).length) {
  throw new Error('eslint.config.js: no warning found in the eslint-plugin-vue recommended rules, check the severity format')
}

export default [
  {
    ignores: ['providencePlugin/**', 'dist/**', 'node_modules/**', 'outils/**', 'docs/**'],
  },
  js.configs.recommended,
  ...pluginVue.configs['flat/recommended'],
  {
    files: ['src/**/*.{js,vue}', 'tests/**/*.js'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: { ...globals.browser },
    },
    rules: {
      ...vueWarningsAsErrors,
      // Masking a variable of an outer scope (in particular the translation function t)
      'no-shadow': ['error', { builtinGlobals: false, hoist: 'functions' }],
      'vue/no-template-shadow': 'error',
      'no-unused-vars': ['error', { ignoreRestSiblings: true }],
      // No inner HTML: use components/TextSlots.vue
      'vue/no-v-html': 'error',
      // Left to Prettier
      'vue/max-attributes-per-line': 'off',
      'vue/singleline-html-element-content-newline': 'off',
      'vue/multiline-html-element-content-newline': 'off',
      'vue/html-self-closing': 'off',
      'vue/html-indent': 'off',
      'vue/html-closing-bracket-newline': 'off',
      'vue/first-attribute-linebreak': 'off',
      'vue/html-closing-bracket-spacing': 'off',
      // Single-word component names (Modal, Section…) are used here
      'vue/multi-word-component-names': 'off',
    },
  },
  {
    files: ['*.config.js', 'tests/**/*.js'],
    languageOptions: { globals: { ...globals.node } },
  },
]
