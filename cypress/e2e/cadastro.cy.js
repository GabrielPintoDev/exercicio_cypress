/// <reference types="cypress" />

describe("Testes para cadastro", () => {
    it("deve preencher o formulário de cadastro", () => {
        cy.visit("https://ebac-agenda-contatos-tan.vercel.app/")
        
        cy.get("input[type='text']").type("Maria Oliveira")
        cy.get("input[type='email']").type("mariaoliveira@teste.com")
        cy.get("input[type='tel']").type("53987654321")
        cy.get('.adicionar').click()

        cy.get('.sc-beqWaB.eQdhbg.contato').should('contain.text', 'Maria Oliveira')
    })
})