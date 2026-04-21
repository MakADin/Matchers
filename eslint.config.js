import js from '@eslint/js';
import prettierConfig from 'eslint-config-prettier';
import globals from 'globals';
import { defineConfig } from 'eslint/config';

export default defineConfig([
  {
    ignores: ['dist/**', 'coverage/**', 'node_modules/**'],
  },
  {
    files: ['**/*.{js,mjs,cjs}'],
    plugins: { js },
    extends: ['js/recommended'],
    languageOptions: {
      globals: { ...globals.browser, ...globals.node, ...globals.jest },
    },
    rules: {
      indent: ['error', 2], // Проверять отступы (2 пробела)
      'no-multi-spaces': 'error', // Запретить лишние пробелы
      'no-trailing-spaces': 'error', // Запретить пробелы в концах строк
      'eol-last': ['error', 'always'], // Пустая строка в конце файла
      'object-curly-spacing': ['error', 'always'],
    },
  },
  prettierConfig,
]);
