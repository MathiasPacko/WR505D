describe('Home Page', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('should display the home page with hero section', () => {
    cy.contains('Bienvenue sur MovieDB').should('be.visible')
    cy.contains('Découvrez une vaste collection de films et d\'acteurs').should('be.visible')
  })

  it('should display featured movies', () => {
    cy.contains('Films en vedette').should('be.visible')
    cy.get('[data-cy=movie-card]').should('have.length.at.least', 1)
  })

  it('should navigate to movies page when clicking "Parcourir les films"', () => {
    cy.contains('Parcourir les films').click()
    cy.url().should('include', '/movies')
  })

  it('should navigate to actors page when clicking "Découvrir les acteurs"', () => {
    cy.contains('Découvrir les acteurs').click()
    cy.url().should('include', '/actors')
  })

  it('should navigate to movie detail when clicking on a movie card', () => {
    cy.get('[data-cy=movie-card]').first().click()
    cy.url().should('include', '/movies/')
  })
})
