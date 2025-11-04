describe('Simple Page Test', () => {
  it('performs a search', () => {
    cy.visit('/')
    cy.get('#searchInput').type('Cypress testing')
    cy.get('#searchButton').click()
    cy.get('#results').should('be.visible')
    cy.get('#searchTerm').should('contain', 'Cypress testing')
  })
})