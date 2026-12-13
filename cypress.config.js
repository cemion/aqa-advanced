const { defineConfig } = require('cypress');

module.exports = defineConfig({
  reporter: 'mochawesome',
  reporterOptions: {
    reportDir: 'cypress/reports/mochawesome',
    reportFilename: '[name]',
    overwrite: false,
    html: false,
    json: true,
    timestamp: 'isoDateTime',
  },
  e2e: {
    baseUrl: 'https://qauto.forstudy.space',
    env: {
      authUser: 'guest',
      authPassword: 'welcome2qauto',
    },
    viewportWidth: 1280,
    viewportHeight: 800,
    video: false,
  },
});
