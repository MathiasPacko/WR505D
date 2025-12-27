describe('Actors Page', () => {
  beforeEach(() => {
    cy.visit('/actors')
  })

  it('should display the actors list page', () => {
    cy.contains('Acteurs').should('be.visible')
  })

  it('should display actor cards', () => {
    cy.get('[data-cy=actor-card]').should('have.length.at.least', 1)
  })

  it('should navigate to actor detail when clicking on an actor card', () => {
    cy.get('[data-cy=actor-card]').first().click()
    cy.url().should('include', '/actors/')
    cy.get('[data-cy=actor-name]').should('be.visible')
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
        cy.get('[data-cy=actor-card]').should('have.length.at.least', 1)
      }
    })
  })
})
