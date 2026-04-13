module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx'],
  transform: {
    '^.+\\.(ts|tsx)$': ['ts-jest', { tsconfig: { strict: true } }],
  },
  moduleNameMapper: {
    // Stub native modules that can't run in Node
    'expo-sqlite': '<rootDir>/src/__mocks__/expo-sqlite.js',
  },
  testMatch: ['**/src/__tests__/**/*.test.ts'],
};
