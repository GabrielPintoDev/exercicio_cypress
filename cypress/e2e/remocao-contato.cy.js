/// <reference types="cypress" />

describe('testes para remoção de contato', () => {
    it('deve remover um contato existente', () => {
        cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')

        cy.contains('gian Souza').should('exist')
        cy.get('.delete').first().click()
        cy.contains('gian Souza').should('not.exist')
    })
})