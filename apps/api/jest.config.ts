import type { Config } from 'jest';

const config: Config = {
    preset: 'ts-jest',
    testEnvironment: 'node',
    rootDir: '.',
    moduleFileExtensions: ['ts', 'js', 'json'],
    testMatch: ['**/test/**/*.e2e-spec.ts'],
    transform: {
        '^.+\\.(t|j)s$': [
            'ts-jest',
            { tsconfig: '<rootDir>/tsconfig.json' }
        ]
    }
};

export default config;
