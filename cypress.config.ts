
import { defineConfig } from 'cypress';

export default defineConfig({
  allowCypressEnv: false,
  video: false,
  screenshotOnRunFailure: true,
  retries: {
    runMode: 1,
    openMode: 0
  },
  reporter: 'spec',
  expose: {
    BOOKER_BASE_URL: 'https://restful-booker.herokuapp.com'
  },
  env: {
    BOOKER_USERNAME: 'admin',
    BOOKER_PASSWORD: 'password123',
    SAUCE_PASSWORD: 'secret_sauce'
  },
  e2e: {
    baseUrl: 'https://www.saucedemo.com',
    specPattern: 'cypress/e2e/**/*.cy.ts',
    supportFile: 'cypress/support/e2e.ts'
  }
});
