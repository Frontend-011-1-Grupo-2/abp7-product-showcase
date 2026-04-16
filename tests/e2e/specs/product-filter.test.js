// Si hay error probar con comando : pnpm exec cypress install

describe('Product Filter', () => {
  beforeEach(() => {
    cy.intercept('GET', '**/products*', {
      statusCode: 200,
      fixtures: 'products.json',
    }).as('getProducts');
  });

  it('filter and shows products by category', () => {
    cy.visit('/');

    cy.wait('@getProducts');

    cy.get('[data-cy="category-filter"]').click();
    cy.contains('women').click();

    cy.get('[data-cy="product-card"]').should('be.visible');
  });
});
