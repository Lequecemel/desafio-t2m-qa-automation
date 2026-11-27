describe('Sauce Demo | purchase journey', () => {
  it('completes a purchase from login through order confirmation', () => {
    cy.sauceLogin();
    cy.get('[data-test="inventory-list"]').should('be.visible');
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('.shopping_cart_badge').should('have.text', '1');
    cy.get('.shopping_cart_link').click();
    cy.get('[data-test="cart-list"]').should('contain', 'Sauce Labs Backpack');
    cy.get('[data-test="checkout"]').click();

    cy.get('[data-test="firstName"]').type('QA');
    cy.get('[data-test="lastName"]').type('Senior');
    cy.get('[data-test="postalCode"]').type('06315-000');
    cy.get('[data-test="continue"]').click();

    cy.url().should('include', '/checkout-step-two.html');
    cy.get('.summary_info').should('be.visible');
    cy.get('[data-test="finish"]').should('be.visible');
    cy.get('[data-test="finish"]').click();
    cy.get('[data-test="complete-header"]').should('be.visible').and('contain', 'Thank you for your order');
    cy.get('[data-test="back-to-products"]').click();
    cy.url().should('include', '/inventory.html');
  });

  it('validates checkout required fields', () => {
    cy.sauceLogin();
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('.shopping_cart_link').click();
    cy.get('[data-test="checkout"]').click();
    cy.get('[data-test="continue"]').click();
    cy.get('[data-test="error"]').should('be.visible').and('contain', 'First Name is required');
  });
});