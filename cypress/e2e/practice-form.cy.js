/// <reference types="Cypress" />
Cypress.on('uncaught:exception', (err, runnable) => {
    return false;
});
describe('Sumbit form', () => {
    it('User can submit form', () => {
        cy.visit('https://demoqa.com/')
        cy.get('.card-body').contains('Forms').click()
        cy.get('.btn.btn-light ').contains('Practice Form').click()
        cy.get('#firstName').clear().type('Emilija')
        cy.get('#lastName').clear().type('Jovanovic')
        cy.get('#userEmail').clear().type('emilijajovanovic25@gmail.com')
        cy.contains('Female').click()
        cy.get('#userNumber').clear().type('065848745')
        cy.get('#dateOfBirth').click()
        cy.get('.react-datepicker__month-select').select('May')
        cy.get('.react-datepicker__year-select').select('1998')
        cy.get('.react-datepicker__week').contains('19').click()
        cy.get('#subjectsInput').type('Philology{enter}')
        cy.contains('Music').click()
        cy.get('#currentAddress').type('Brace Kovac')
        cy.get("#state").scrollIntoView().click({ force: true });
    cy.get("#react-select-3-input").type("Uttar Pradesh{enter}", { force: true });
    cy.get("#city").scrollIntoView().click({ force: true });
    cy.get("#react-select-4-input").type("Agra{enter}", { force: true });
    cy.get('#submit').click()
    

    cy.contains('td','Student Name').next().should('have.text','Emilija Jovanovic')
    cy.contains('td','Student Email').next().should('have.text','emilijajovanovic25@gmail.com')
    cy.contains('td','Gender').next().should('have.text','Female')
    cy.contains('td','').next().should('have.text','Female')





       

      

        
      




    })

})
