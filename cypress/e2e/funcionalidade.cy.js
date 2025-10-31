
import funcionalidade from '../pages/funcionalidade'

describe('template spec', () => {
  it('funcionalidade', () => {
    cy.visit('/login')
    funcionalidade.funcionalidade()
  })
})