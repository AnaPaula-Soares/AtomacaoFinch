

import carro1 from '../pages/carro1'
import login from '../pages/login'


describe('template spec', () => {


  it('carrinho de compras vazio', () => {
    cy.visit('/login')
    login.login()
    //cy.visit('https://automationpratice.com.br/my-account')
    carro1.carro1()
  })
})