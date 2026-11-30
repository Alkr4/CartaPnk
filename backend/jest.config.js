'use strict';
module.exports = {
  testEnvironment: 'node',
  roots: ['<rootDir>/tests'],
  setupFiles: ['<rootDir>/tests/setup-env.js'],
  globalSetup: '<rootDir>/tests/global-setup.js',
  testTimeout: 20000,
  collectCoverageFrom: ['src/**/*.js', '!src/server.js'],
  coverageDirectory: 'reportes/cobertura',
  coverageReporters: ['text-summary', 'lcov'],
  // en Jenkins (QA) se pide además el resultado en formato JUnit, que Jenkins muestra por prueba y como tendencia
  reporters: process.env.JEST_JUNIT_OUTPUT_FILE ? ['default', 'jest-junit'] : ['default'],
};
