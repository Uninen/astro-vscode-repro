import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'
import astro from 'eslint-plugin-astro'
import pluginVue from 'eslint-plugin-vue'
import tseslint from 'typescript-eslint'
import { globalIgnores } from 'eslint/config'

export default defineConfigWithVueTs(
  {
    name: 'app/files-to-lint',
    files: ['**/*.{ts,mts,vue}'],
  },

  globalIgnores([
    '**/dist/**',
    '**/.astro/**',
    '**/node_modules/**',
    'astro.config.ts',
    'eslint.config.ts',
  ]),

  pluginVue.configs['flat/recommended'],
  vueTsConfigs.strictTypeChecked,

  astro.configs.recommended,

  {
    name: 'app/rules',
    rules: {
      'vue/multi-word-component-names': 'off',
      '@typescript-eslint/triple-slash-reference': 'off',
    },
  },

  {
    name: 'app/astro-disable-type-checked-rules',
    files: ['**/*.astro', '**/*.astro/*.ts'],
    languageOptions: tseslint.configs.disableTypeChecked.languageOptions,
    rules: tseslint.configs.disableTypeChecked.rules,
  },
)
