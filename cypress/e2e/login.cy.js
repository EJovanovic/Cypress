describe('Login functionality', () => {

  beforeEach('Before method',() =>{
  cy.visit('https://practicetestautomation.com/')
  cy.get('#menu-item-20').click()
    cy.contains('Test Login Page').click()
})

it('Login form with valid credentials', () => {
    cy.get('#username').clear().type('student')
    cy.get('#password').clear().type('Password123')
    cy.get('#submit').click()
    cy.url().should('contains','logged-in')
    cy.should('contains','Log out')
  })
  it('Login with invalid username and password',() => {
    cy.get('#username').clear().type('medo12')
    cy.get('#password').clear().type('Password1')
    cy.get('#submit').click()
    cy.url().should('contains', 'test-login')
   
  
  })
  it('Username,password field and submit button are visible',() => {
    cy.get('#username').should('be.visible')
    cy.get('#password').should('be.visible')
    cy.get('#submit').should('be.visible')
  })
  it.only('User can not log in with empty fields',() => {
    cy.get('#username').type('')
    cy.get('#password').type('')
    cy.get('#submit').click
    cy.url().should('eq','https://practicetestautomation.com/practice-test-login/')
    cy.get()



  })
  
})