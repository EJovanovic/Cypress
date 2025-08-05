/// <reference types="Cypress" />
Cypress.on('uncaught:exception', (err, runnable) => {
      return false;
});
describe('Web Tables', () => {
    beforeEach('Page set up',()=>{
         cy.visit('https://demoqa.com/')
        cy.contains('Elements').click()
        cy.contains('Web Tables').click()
    })
    it.only('Delete all rows and add a new one',() => {
        cy.contains('.rt-tr-group', 'Cierra')    
        .find('#delete-record-1')              
        .click();
        cy.contains('.rt-tr-group', 'Alden')    
        .find('#delete-record-2')              
        .click();
        cy.contains('.rt-tr-group', 'Kierra')    
        .find('#delete-record-3')              
        .click();
        cy.wait(1000)

    cy.get('.rt-tbody').should('not.contain', 'Cierra');
    cy.wait(500)
    cy.get('.rt-tbody').should('not.contain', 'Kierra');
    cy.wait(500)
    cy.get('.rt-tbody').should('not.contain', 'Alden');

    cy.get('#addNewRecordButton').click();

    const firstName='Emilija'
    const lastName='Jovanovic'
    const email='emilijajovanovic25@gmail.com'
    const age='27'
    const salary='2000'
    const department='IT'


    cy.get('#firstName').clear().type(firstName)
    cy.get('#lastName').clear().type(lastName)
    cy.get('#userEmail').clear().type(email)
    cy.get('#age').clear().type(age)
    cy.get('#salary').clear().type(salary)
    cy.get('#department').clear().type(department)
    cy.get('#submit').click()

    cy.wait(500)

    cy.get('.rt-tr-group').should('contain','Emilija')
     cy.get('.rt-tr-group').should('contain','Jovanovic')
     cy.get('.rt-tr-group').should('contain','emilijajovanovic25@gmail.com')
     cy.get('.rt-tr-group').should('contain','27')
     cy.get('.rt-tr-group').should('contain','2000')
     cy.get('.rt-tr-group').should('contain','IT')


   



    
    })
})

   

    
     
 


    






