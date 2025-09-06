export default {
    preset: 'react-native',
    setupFilesAfterEnv: ['@testing-library/jest-native/extend-expect'],
    transform: { '^.+\\.[jt]sx?$': 'babel-jest' },
    transformIgnorePatterns: [
        'node_modules/(?!(react-native|@react-native|react-native-[^/]+|@react-navigation/[^/]+|expo(nent)?|@expo(nent)?/[^/]+|expo-[^/]+|@expo-[^/]+|@expo/[^/]+|expo-modules-core)/)'
    ],
    moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
    testRegex: '(/__tests__/.*|\\.(test|spec))\\.[jt]sx?$'
};
