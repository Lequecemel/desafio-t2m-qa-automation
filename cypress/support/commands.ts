/// <reference types="cypress" />

declare global {
  namespace Cypress {
    interface Chainable {
      sauceLogin(username?: string, password?: string): Chainable<void>;
      sauceLogout(): Chainable<void>;
    }
  }
}

Cypress.Commands.add('sauceLogin', (username = 'standard_user', password = Cypress.env('SAUCE_PASSWORD')) => {
  cy.visit('/');
  cy.get('[data-test="username"]').should('be.visible').type(username);
  cy.get('[data-test="password"]').type(password, { log: false });
  cy.get('[data-test="login-button"]').click();
});

Cypress.Commands.add('sauceLogout', () => {
  cy.get('#react-burger-menu-btn').click();
  cy.get('#logout_sidebar_link').should('be.visible').click();
  cy.get('[data-test="login-button"]').should('be.visible');
});

export {};