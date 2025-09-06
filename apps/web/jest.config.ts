import nextJest from 'next/jest';

const createJestConfig = nextJest({ dir: './' });

const config = {
    testEnvironment: 'jsdom',
    setupFilesAfterEnv: ['@testing-library/jest-dom'],
    testMatch: ['<rootDir>/test/**/*.test.[jt]s?(x)', '<rootDir>/test/**/*.spec.[jt]s?(x)']

};

export default createJestConfig(config);
