describe('Cart', () => {

  it('კალათაში ნივთის დამატება', () => {
    cy.fixture('cart').then((data) => {

      cy.openHomeKa();

      cy.intercept('GET', '**/ka/add_to_cart*').as('addToCart');

      cy.openProduct(data.product.url);
      cy.addToCart();

      cy.wait('@addToCart', { timeout: 20000 })
        .its('response.statusCode')
        .should('eq', 200);

      cy.openCart();

      cy.contains('+', { timeout: 10000 }).should('exist');
      cy.contains('-', { timeout: 10000 }).should('exist');

      cy.get('body').should('contain', data.product.name);

    });
  });

});
it('კალათაში ნივთის რაოდენობის გაზრდა (+)', () => {
  cy.fixture('cart').then((data) => {

    Cypress.config('pageLoadTimeout', 120000);

    cy.openHomeKa();

    cy.intercept('GET', '**/ka/add_to_cart*').as('addToCart');
    cy.intercept('GET', '**/ka/change_qty_by_one*').as('changeQty');

    cy.openProduct(data.product.url);
    cy.addToCart();

    cy.wait('@addToCart', { timeout: 20000 })
      .its('response.statusCode')
      .should('eq', 200);

    cy.openCart();

    cy.get('div.cart-item', { timeout: 10000 }).first().as('productBlock');

    cy.get('@productBlock').within(() => {
      cy.get('button, a, div, span')
        .filter(':visible')
        .last()
        .click({ force: true });
    });

    cy.wait('@changeQty', { timeout: 20000 }).then((interception) => {
      expect(interception.response.statusCode).to.eq(200);
      expect(interception.request.url).to.include('action=plus');
    });

    cy.openCart();
    cy.get('div.cart-item', { timeout: 10000 }).should('exist');

  });
});
