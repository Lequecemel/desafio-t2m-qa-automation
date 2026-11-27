
/// <reference types="cypress" />

declare global {
  namespace Cypress {
    interface Chainable {
      sauceLogin(username?: string, password?: string): Chainable<void>;
      sauceLogout(): Chainable<void>;
    }
  }
}

Cypress.Commands.add('sauceLogin', (username = 'standard_user', password?: string) => {
  return cy.env(['SAUCE_PASSWORD']).then(({ SAUCE_PASSWORD }) => {
    const resolvedPassword = password ?? SAUCE_PASSWORD;

    if (typeof resolvedPassword !== 'string' || !resolvedPassword) {
      throw new Error('SAUCE_PASSWORD não foi configurada corretamente.');
    }

    cy.visit('/');
    cy.get('[data-test="username"]').should('be.visible').type(username);
    cy.get('[data-test="password"]').type(resolvedPassword, { log: false });
    cy.get('[data-test="login-button"]').click();
  });
});

Cypress.Commands.add('sauceLogout', () => {
  cy.get('#react-burger-menu-btn').click();
  cy.get('#logout_sidebar_link').should('be.visible').click();
  cy.get('[data-test="login-button"]').should('be.visible');
});

export {};
