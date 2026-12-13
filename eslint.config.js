// ESLint flat configuration: JavaScript and Vue single-file components of the interface (src/).
// Formatting is left to Prettier: the layout rules of eslint-plugin-vue are turned off below.
import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'
import globals from 'globals'

// Rules that the Vue recommended set reports as warnings ('warn' or 1): errors, now that the code base passes all
// of them (vue/no-v-html stays a warning below, until the security plan reviews each use)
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
// A plugin version that writes its severities differently would silently turn this conversion off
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
      // Inner HTML: kept as a warning until the security plan reviews each use
      'vue/no-v-html': 'warn',
      // Layout rules owned by Prettier
      'vue/max-attributes-per-line': 'off',
      'vue/singleline-html-element-content-newline': 'off',
      'vue/multiline-html-element-content-newline': 'off',
      'vue/html-self-closing': 'off',
      'vue/html-indent': 'off',
      'vue/html-closing-bracket-newline': 'off',
      'vue/first-attribute-linebreak': 'off',
      'vue/html-closing-bracket-spacing': 'off',
      // Single-word component names (Modal, Section, Check…) are part of this code base
      'vue/multi-word-component-names': 'off',
    },
  },
  {
    files: ['*.config.js', 'tests/**/*.js'],
    languageOptions: { globals: { ...globals.node } },
  },
]
