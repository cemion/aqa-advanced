const { defineConfig } = require('cypress');
const baseConfig = require('../../cypress.config');

module.exports = defineConfig({
  ...baseConfig,
  e2e: {
    ...baseConfig.e2e,
    baseUrl: 'https://qauto2.forstudy.space',
    env: {
      ...baseConfig.e2e.env,
      userEmail: 'aqa.hw21.qauto2@test.com',
      userPassword: 'Qauto2Pass1',
    },
  },
});
