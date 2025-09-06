import tseslint from 'typescript-eslint';
import nextPlugin from '@next/eslint-plugin-next';

export default [
    {
        ignores: [
            'node_modules/',
            '.next/',
            'dist/',
            'coverage/',
            'next-env.d.ts'
        ]
    },
    ...tseslint.configs.recommended,
    {
        files: ['**/*.{js,jsx,ts,tsx}'],
        languageOptions: {
            parser: tseslint.parser,
            ecmaVersion: 2022,
            sourceType: 'module',
            globals: {
                window: 'readonly',
                document: 'readonly',
                navigator: 'readonly'
            }
        },
        plugins: {
            '@next/next': nextPlugin
        },
        rules: {
            '@next/next/no-img-element': 'error',
            '@next/next/no-sync-scripts': 'error',
            '@next/next/no-html-link-for-pages': 'off'
        }
    }
];
