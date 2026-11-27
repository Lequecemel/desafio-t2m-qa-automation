describe('Sauce Demo | non-standard user behavior', () => {
  it('documents problem_user image/content anomaly while confirming core page loads', () => {
    cy.sauceLogin('problem_user');
    cy.url().should('include', '/inventory.html');
    cy.get('[data-test="inventory-list"]').should('be.visible');
    cy.get('.inventory_item').should('have.length.greaterThan', 0);
    // This user is intentionally known for inconsistent product imagery/content.
    // Assertions avoid hardcoding an unstable image URL as a pass/fail criterion.
  });

  it('confirms performance_glitch_user eventually loads inventory', () => {
    cy.sauceLogin('performance_glitch_user');
    cy.get('[data-test="inventory-list"]', { timeout: 20000 }).should('be.visible');
  });
});