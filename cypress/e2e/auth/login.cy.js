describe('Authentication', () => {
  beforeEach(() => {
    // Clear any existing auth state
    cy.clearLocalStorage()
  })

  describe('Login Page', () => {
    beforeEach(() => {
      cy.visit('/login')
    })

    it('should display login form', () => {
      cy.contains('Connexion').should('be.visible')
      cy.get('[data-cy=login-email]').should('be.visible')
      cy.get('[data-cy=login-password]').should('be.visible')
      cy.get('[data-cy=login-submit]').should('be.visible')
    })

    it('should display test account information', () => {
      cy.contains('Comptes de test').should('be.visible')
      cy.contains('admin@example.com').should('be.visible')
      cy.contains('test@example.com').should('be.visible')
    })

    it('should login with valid admin credentials', () => {
      cy.get('[data-cy=login-email]').type('admin@example.com')
      cy.get('[data-cy=login-password]').type('admin123')
      cy.get('[data-cy=login-submit]').click()

      // Should redirect to home page
      cy.url().should('eq', Cypress.config().baseUrl + '/')

      // Should have token in localStorage
      cy.window().its('localStorage.token').should('exist')

      // Should show logout button
      cy.get('[data-cy=logout-button]').should('be.visible')
    })

    it('should login with valid user credentials', () => {
      cy.get('[data-cy=login-email]').type('test@example.com')
      cy.get('[data-cy=login-password]').type('password123')
      cy.get('[data-cy=login-submit]').click()

      // Should redirect to home page
      cy.url().should('eq', Cypress.config().baseUrl + '/')

      // Should have token in localStorage
      cy.window().its('localStorage.token').should('exist')

      // Should show logout button
      cy.get('[data-cy=logout-button]').should('be.visible')
    })

    it('should show error with invalid credentials', () => {
      cy.get('[data-cy=login-email]').type('invalid@example.com')
      cy.get('[data-cy=login-password]').type('wrongpassword')
      cy.get('[data-cy=login-submit]').click()

      // Should stay on login page
      cy.url().should('include', '/login')

      // Should show error message
      cy.contains('Email ou mot de passe incorrect').should('be.visible')
    })

    it('should require email and password fields', () => {
      cy.get('[data-cy=login-submit]').click()

      // Should still be on login page (HTML5 validation)
      cy.url().should('include', '/login')
    })
  })

  describe('Logout', () => {
    beforeEach(() => {
      // Login before each test
      cy.visit('/login')
      cy.get('[data-cy=login-email]').type('test@example.com')
      cy.get('[data-cy=login-password]').type('password123')
      cy.get('[data-cy=login-submit]').click()
      cy.url().should('eq', Cypress.config().baseUrl + '/')
    })

    it('should logout successfully', () => {
      // Should be logged in
      cy.window().its('localStorage.token').should('exist')
      cy.get('[data-cy=logout-button]').should('be.visible')

      // Click logout
      cy.get('[data-cy=logout-button]').click()

      // Should clear token
      cy.window().its('localStorage.token').should('not.exist')

      // Should show login link
      cy.contains('Connexion').should('be.visible')
    })
  })

  describe('Protected Routes', () => {
    it('should redirect to login when accessing admin without auth', () => {
      cy.visit('/admin')
      cy.url().should('include', '/login')
    })

    it('should allow access to admin after login', () => {
      // Login first
      cy.login('admin@example.com', 'admin123')

      // Visit admin page
      cy.visit('/admin')
      cy.url().should('include', '/admin')
      cy.contains('Tableau de bord').should('be.visible')
    })
  })
})
