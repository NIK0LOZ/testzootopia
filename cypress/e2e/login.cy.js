describe('ზოოტოპია – ავტორიზაციის ვალიდაცია', () => {
  beforeEach(() => {
    cy.visit('https://testzootopia.loremipsum.ge/ka')
  })

  it('ავტორიზაცია არასწორი პაროლით', () => {
    cy.fixture('example').then((user) => {
      cy.openLoginPopup()

      cy.get('input[type="email"]:visible').first().type(user.email)
      cy.get('input[type="password"]:visible').first().type(user.wrongPassword)

      cy.get('input[type="password"]:visible')
  .first()
  .closest('form, .modal, .popup, .auth, .login, div')
  .within(() => {
    cy.get('button, a, [role="button"], input[type="submit"], input[type="button"]')
      .filter(':visible')
      .first()
      .click({ force: true })
      })

      cy.url().should('include', '/ka')
      cy.contains('შესვლა').should('exist')
    })
  })
})
