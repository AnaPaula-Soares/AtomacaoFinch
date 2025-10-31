
import { fakerPT_BR } from '@faker-js/faker'

class carro1 {

    carro1() {

        cy.get('[class="fa fa-shopping-bag"]').first().click({ force: true })
        cy.wait(2000)

        cy.get('[class="fa fa-trash"]').first().click({ force: true })
        cy.wait(2000)

        cy.get('[class="fa fa-trash"]').first().click({ force: true })
        cy.wait(2000)

            cy.get('[class="fa fa-trash"]').first().click({ force: true })
        cy.wait(2000)







    }

}
export default new carro1