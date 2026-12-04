describe ("Home page", () => {
    it("shows the Bit heading", () => {
        cy.visit("/");
        cy.get("h1").should("contain", "Bit");
    });
});