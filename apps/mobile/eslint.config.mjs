import tseslint from 'typescript-eslint';

export default [
    {
        ignores: [
            'node_modules/',
            'dist/',
            'coverage/',
            '.expo/',
            'web-build/',
            'android/',
            'ios/'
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
                __DEV__: 'readonly',
                console: 'readonly',
                JSX: 'readonly'
            }
        },
        rules: {
            'no-console': ['warn', { allow: ['warn', 'error'] }]
        }
    }
];
