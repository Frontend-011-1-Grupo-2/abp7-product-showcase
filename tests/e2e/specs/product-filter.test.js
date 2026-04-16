// Si hay error probar con comando : pnpm exec cypress install

describe('Product Filter', () => {
  beforeEach(() => {
    cy.intercept('GET', '**/products*', {
      statusCode: 200,
      fixture: 'products.json', // hubo un error de tipeo, decía fixtures y debe ser fixture
    }).as('getProducts');
  });

  it('filter and shows products by category', () => {
    cy.visit('/');

    cy.wait('@getProducts');

    cy.get('[data-cy="category-filter"]').click();
    cy.get('.v-list-item').contains('kids').click(); // nos aseguramos de que se ve el item de lista del select con la palabra kids y luego hacemos click para filtrar

    cy.get('[data-cy="product-card"]')
      .should('be.visible')
      .and('have.length', 1);
  });
});
