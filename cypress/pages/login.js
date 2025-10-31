
import { fakerPT_BR } from '@faker-js/faker'

class login {

    login() {

        const nomeSanitizado = (fakerPT_BR.person.fullName() || 'Ana Maria')
            .normalize('NFD')                  // separa acentos
            .replace(/[\u0300-\u036f]/g, '')   // remove acentos
            .replace(/[^A-Za-z\s]/g, ' ')      // remove pontuação/dígitos, mantém letras e espaço
            .replace(/\s+/g, ' ')              // compacta múltiplos espaços
            .trim()
            .slice(0, 255);



        cy.get('.right_list_fix').contains('a', 'Login').click()
        cy.get('#user').type('teste@gmail.com', { delay: 100 })
        cy.get('#password').type(' 123456', { delay: 100 })
        cy.wait(2000)
        cy.get('#btnLogin').click()

        cy.wait(2000)
        cy.get('#swal2-title').should('have.text', 'Login realizado')
        cy.wait(1000)
        cy.get('.swal2-confirm').click()

        cy.wait(4000)
        

    }

}
export default new login