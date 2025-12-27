describe('Movies Page', () => {
  beforeEach(() => {
    cy.visit('/movies')
  })

  it('should display the movies list page', () => {
    cy.contains('Films').should('be.visible')
  })

  it('should display movie cards', () => {
    cy.get('[data-cy=movie-card]').should('have.length.at.least', 1)
  })

  it('should display search bar', () => {
    cy.get('[data-cy=search-movies]').should('be.visible')
    cy.get('[data-cy=search-submit]').should('be.visible')
  })

  it('should search for movies', () => {
    cy.get('[data-cy=search-movies]').type('test')
    cy.get('[data-cy=search-submit]').click()
    // Wait for search results to load
    cy.wait(500)
  })

  it('should navigate to movie detail when clicking on a movie card', () => {
    cy.get('[data-cy=movie-card]').first().click()
    cy.url().should('include', '/movies/')
    cy.get('[data-cy=movie-title]').should('be.visible')
    cy.get('[data-cy=movie-description]').should('be.visible')
  })

  it('should display pagination controls', () => {
    cy.contains('Précédent').should('be.visible')
    cy.contains('Suivant').should('be.visible')
    cy.contains(/Page \d+ sur \d+/).should('be.visible')
  })

  it('should navigate between pages', () => {
    // Click next page if available
    cy.contains('Suivant').then($btn => {
      if (!$btn.is(':disabled')) {
        cy.wrap($btn).click()
        cy.wait(500)
        cy.get('[data-cy=movie-card]').should('have.length.at.least', 1)
      }
    })
  })
})
