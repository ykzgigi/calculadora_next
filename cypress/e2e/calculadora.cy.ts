describe("Calculadora", () => {
  beforeEach(() => {
    cy.visit("http://localhost:3000");
  });

  it("soma corretamente", () => {
    cy.get('[data-cy="num1"]').type("10");
    cy.get('[data-cy="num2"]').type("5");
    cy.get('[data-cy="add"]').click();
    cy.get('[data-cy="result"]').should("contain", "15");
  });
});