/** @type {import('prettier').Config} */
export default {
  printWidth: 80,
  semi: true,
  singleQuote: true,
  plugins: ['@ianvs/prettier-plugin-sort-imports'],
  importOrder: ['<BUILTIN_MODULES>', '<THIRD_PARTY_MODULES>', '^@/', '^[.]'],
};
