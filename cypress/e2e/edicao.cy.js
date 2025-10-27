/// <reference types="cypress" />

describe('testes para edição de contato', () => {
    it('deve editar um contato existente', () => {
        cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')

        cy.get('.edit').first().click()
        cy.get('input[placeholder="Nome"]').clear().type('Gabriel Alterado')
        cy.get('input[placeholder="E-mail"]').clear().type('gabriel@alterado.com')
        cy.get('input[placeholder="Telefone"]').clear().type('51988888888')
        cy.get('.alterar').click()

        cy.contains('Gabriel Alterado').should('exist')
        cy.contains('gabriel@alterado.com').should('exist')
    })
})