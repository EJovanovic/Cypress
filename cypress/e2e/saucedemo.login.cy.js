/// <reference types="Cypress" />
describe('Login fucionality', () => {
    it('Login with valid credentials',() => {
        cy.visit('https://www.saucedemo.com/')
        cy.get('#user-name').clear().type('standard_user')
        cy.get('#password').clear().type('secret_sauce')
        cy.get('#login-button').click()

        cy.url().should('eq','https://www.saucedemo.com/inventory.html')
        cy.get('#react-burger-menu-btn').should('be.visible')
        cy.get('#shopping_cart_container').should('be.visible')
})
})