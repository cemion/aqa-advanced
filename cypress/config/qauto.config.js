const { defineConfig } = require('cypress');
const baseConfig = require('../../cypress.config');

module.exports = defineConfig({
  ...baseConfig,
  e2e: {
    ...baseConfig.e2e,
    baseUrl: 'https://qauto.forstudy.space',
    env: {
      ...baseConfig.e2e.env,
      userEmail: 'aqa.hw21.qauto@test.com',
      userPassword: 'Qauto1Pass1',
    },
  },
});
