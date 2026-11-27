describe('Sauce Demo | authentication', () => {
  it('shows validation for empty login', () => {
    cy.visit('/');
    cy.get('[data-test="login-button"]').click();
    cy.get('[data-test="error"]').should('be.visible').and('contain', 'Username is required');
  });

  it('shows validation for invalid password', () => {
    cy.visit('/');
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('wrong-password');
    cy.get('[data-test="login-button"]').click();
    cy.get('[data-test="error"]').should('be.visible').and('contain', 'Username and password do not match');
  });

  it('blocks locked-out user', () => {
    cy.sauceLogin('locked_out_user');
    cy.get('[data-test="error"]').should('be.visible').and('contain', 'locked out');
  });

  it('allows standard user and logout', () => {
    cy.sauceLogin();
    cy.url().should('include', '/inventory.html');
    cy.sauceLogout();
    cy.url().should('eq', 'https://www.saucedemo.com/');
  });
});