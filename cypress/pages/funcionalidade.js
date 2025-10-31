

class funcionalidade {

    funcionalidade(){
       cy.get('.right_list_fix').contains('a', 'Login').click()

        cy.get('#user').type(' ' , {delay: 100})
        cy.get('#password').type(' ' , {delay: 100})

        cy.get('#btnLogin').click()
        cy.wait(2000)
        
    }

}
export default new funcionalidade