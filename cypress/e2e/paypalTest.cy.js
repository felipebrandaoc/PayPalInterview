Cypress.on('uncaught:exception', (err, runnable) => {
    // returning false here prevents Cypress from
    // failing the test
    return false
})

describe('PayPal Simple Validation', () => {
  it('Filling Form', () => {
    cy.visit('https://demoqa.com/text-box');
    cy.get('input[id="userName"]').should('be.visible').type('John Doe');
    cy.get('input[id="userEmail"]').should('be.visible').type('john.doe@example.com');
    cy.get('[id="currentAddress"]').should('be.visible').type('123 Main St');
    cy.get('[id="permanentAddress"]').should('be.visible').type('456 Secondary St');
    cy.get('button[id="submit"]').should('be.visible').click();

    cy.get('p[id="name"]').should('be.visible');
    cy.contains('John Doe')
    cy.get('p[id="email"]').should('be.visible');
    cy.contains('john.doe@example.com')
    cy.get('p[id="currentAddress"]').should('be.visible');
    cy.contains('123 Main St')
    cy.get('p[id="permanentAddress"]').should('be.visible');
    cy.contains('456 Secondary St')
  })

  it('Send HTTP Request', () => {
    cy.request('https://jsonplaceholder.typicode.com/posts/1').then(response => {
      expect(response.status).to.eq(200);
      expect(response.body).to.contain('userId');
      expect(response.body).to.contain('id');
      expect(response.body).to.contain('title');
      expect(response.body).to.contain('body');
      expect(response.bodi.id).to.eq(1);
    })
  })
})