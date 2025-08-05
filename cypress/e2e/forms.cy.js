/// <reference types="Cypress" />

describe('Forms,fields and buttons', () => {
  it('Submit form', () => {
    cy.visit('https://practice-automation.com/form-fields/')
    cy.get('#name-input').clear().type('John')
    cy.get('input[type="password"]').clear().type('Password123')
    //cy.get('[type="password"]').type('Password123')
    cy.get('#drink1').click()
    cy.contains('Milk').click()
    cy.contains('Red').click()
    cy.contains('ee').click()
    cy.get('#automation').select('Yes')
    cy.get('#email').clear().type('emilijajovanovic25@gmail.com')
    cy.get('#message').clear().type('poruka')
    cy.get('#submit-btn').click()
   // cy.get('#name-input').should('be.empty')
   cy.get('#name-input').should('have.value','')

  })
  it('Submit form with const',() => {
    const name='John'
    const password='password44'
    const email='emiilijajov22@gmail.com'
    const message='haaloo'
    const drink='Milk'
    const color='Red'

    cy.visit('https://practice-automation.com/form-fields/')
    cy.get('#name-input').clear().type(name)
    cy.get('input[type="password"]').clear().type(password)
    //cy.get('[type="password"]').type('Password123')
    cy.get('#drink1').click()
    cy.contains(drink).click()
    cy.contains(color).click()
    cy.contains('ee').click()
    cy.get('#automation').select('Yes')
    cy.get('#email').clear().type(email)
    cy.get('#message').clear().type(message)
    cy.get('#submit-btn').click()
   // cy.get('#name-input').should('be.empty')
   cy.get('#name-input').should('have.value','')




  })

  it('let,var,const',()=>{
    let.name='John'
    let.lastname=2
    let.middlename=true
    let.middlename=nam


  })
})