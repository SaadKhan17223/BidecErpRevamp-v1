import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

const config = [
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
    },
  },
  { ignores: ['.next/', 'src/payload-types.ts', 'src/migrations/', 'src/app/(payload)/', 'next-env.d.ts', 'public/assets/', '.taste-skill/', 'shots/'] },
]

export default config
