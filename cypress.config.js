const { defineConfig } = require('cypress');

module.exports = defineConfig({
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
