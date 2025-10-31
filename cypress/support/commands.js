// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

// --- Custom command: open cart offcanvas ---
// Prefer clicking the anchor that toggles the cart offcanvas, not just the icon.
// Tries multiple robust strategies to avoid brittle nth-child selectors.
Cypress.Commands.add('openCart', () => {
  // Aguarda o header/nav renderizar para reduzir flakiness
  cy.get('header, .header, nav', { timeout: 10000 }).should('exist')

  const candidates = [
    'a.offcanvas-toggle',
    'button.offcanvas-toggle',
    '[data-bs-toggle="offcanvas"]',
    '[data-toggle="offcanvas"]',
    'a[href*="#offcanvas"]',
    'a[href*="cart"]'
  ]

  cy.get('body').then($body => {
    const found = candidates.find(sel => $body.find(sel).length > 0)

    if (found) {
      cy.get(found).first().click({ force: true })
      return
    }

    // Fallback por texto visível
    cy.contains('a,button', /Carrinho|Cart|Shopping/i).then($el => {
      if ($el && $el.length) {
        cy.wrap($el).click({ force: true })
      } else {
        // Mensagem clara para depuração: provavelmente está na página errada (ex.: /login)
        throw new Error('Não encontrei o botão/ícone do carrinho. Garanta que está em uma página com header (ex.: home) e que o carrinho existe.')
      }
    })
  })
})