describe("ზოოტოპია – რეგისტრაცია", () => {
  it("რეგისტრაცია ცარიელი ველებით", () => {
   cy.visit("https://testzootopia.loremipsum.ge/ka/register", {
  failOnStatusCode: false,
  pageLoadTimeout: 120000
})


    cy.contains("რეგისტრაცია").click({ force: true })

    // Assertion 1
    cy.get("input").should("have.length.greaterThan", 0)

    // Assertion 2
    cy.url().should("include", "/ka/register")
  })

  it("რეგისტრაცია სხვადასხვა პაროლებით", () => {
    cy.visit("https://testzootopia.loremipsum.ge/ka/register", { failOnStatusCode: false })

    cy.get("input[type=\"text\"]:visible").first().type("Zoo Tester")
    cy.get("input[type=\"email\"]:visible").first().type("petlover@zootopia.ge")

    cy.get("input[type=\"password\"]:visible").first().type("ZooTest123!")
    cy.get("input[type=\"password\"]:visible").eq(1).type("ZooTest123!DIFF")

    cy.contains("რეგისტრაცია").click({ force: true })

    cy.url().should("include", "/ka/register")

    cy.get("input[type=\"email\"]:visible").should("exist")
  })
})
