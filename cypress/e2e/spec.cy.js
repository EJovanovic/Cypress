/// <reference types="Cypress" />


describe('Test Scenario description', () => {
  before('Before class',()=>{

  })
  beforeEach('Before method',() =>{
    cy.visit('https://www.saucedemo.com/')
  }
  )
  afterEach('After method',()=>{
    cy.log('test je gotov')

})
after('After class',()=>{
  cy.log('kraj svih testova')
})
  
  it.only('Test Case description', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.url().should('contains',"saucedemo.com")
    cy.url().should('eq',"https://www.saucedemo.com/")
  })

it('Title verification',()=>{
  cy.visit('https://www.saucedemo.com/')
  cy.title().should('eq','Swag Labs')
})

it('Elements are present',()=>{
  cy.visit('https://www.saucedemo.com/')
  cy.get('#user-name').should('be.visible')
  cy.get('#password').should('be.visible')
  cy.get('#login-button').should('be.visible')
})
//bug present 
it.skip('Log and reload',()=>{
  cy.visit('https://www.saucedemo.com/')
  cy.log('Ispis iz konzole')
  cy.wait(2000)
  cy.reload()


})




})