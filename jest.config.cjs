module.exports = {
  transform: {
    '^.+\\.ts?$': 'ts-jest',
  },
  testEnvironment: '<rootDir>/scripts/jest-environment.cjs',
  testRegex: './src/.*\\.(test|spec)?\\.(js|ts)$',
  moduleFileExtensions: ['ts', 'js', 'json', 'node'],
  roots: ['<rootDir>/src'],
  setupFilesAfterEnv: ["<rootDir>/scripts/set-tests-up.cjs"]
};
