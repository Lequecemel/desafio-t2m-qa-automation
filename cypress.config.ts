import { defineConfig } from 'cypress';

export default defineConfig({
  video: false,
  screenshotOnRunFailure: true,
  retries: {
    runMode: 1,
    openMode: 0
  },
  reporter: 'spec',
  e2e: {
    baseUrl: 'https://www.saucedemo.com',
    specPattern: 'cypress/e2e/**/*.cy.ts',
    supportFile: 'cypress/support/e2e.ts',
    env: {
      BOOKER_BASE_URL: 'https://restful-booker.herokuapp.com',
      BOOKER_USERNAME: 'admin',
      BOOKER_PASSWORD: 'password123',
      SAUCE_PASSWORD: 'secret_sauce'
    }
  }
});