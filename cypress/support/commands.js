// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************

// Custom command for login
Cypress.Commands.add('login', (email, password) => {
  cy.visit('/login')
  cy.get('[data-cy=login-email]').type(email)
  cy.get('[data-cy=login-password]').type(password)
  cy.get('[data-cy=login-submit]').click()
  cy.url().should('not.include', '/login')
})

// Custom command for logout
Cypress.Commands.add('logout', () => {
  cy.get('[data-cy=logout-button]').click()
  cy.url().should('eq', Cypress.config().baseUrl + '/')
})

// Custom command to check if user is authenticated
Cypress.Commands.add('isAuthenticated', () => {
  cy.window().its('localStorage.token').should('exist')
})
