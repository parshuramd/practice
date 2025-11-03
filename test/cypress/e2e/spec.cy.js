describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://example.cypress.io')
    cy.get('div:nth-child(4) li:nth-child(1) ul li:nth-child(1) a').click();
    cy.get('#query-btn').click();
    cy.get('#query-btn').should('have.text', '\n                Button\n              ');
    cy.get('#querying div:nth-child(3) > div.col-xs-7 > pre > code.javascript > span.hljs-comment').click();
    cy.get('#querying div:nth-child(3) > div.col-xs-7 > pre > code.javascript').click();
    cy.get('#querying div:nth-child(3) > div.col-xs-7 > pre > code.javascript > span.hljs-comment').should('have.text', '// or you can get an element\'s CSS property');
  })
});

it('Test', function() {
  cy.visit('https://rahulshettyacademy.com/AutomationPractice/')
  cy.get('#radio-btn-example label[for="radio1"]').click();
  cy.get('#radio-btn-example input[value="radio1"]').check();
  cy.get('#radio-btn-example label[for="radio2"]').click();
  cy.get('#radio-btn-example input[value="radio2"]').check();
  cy.get('#radio-btn-example input[value="radio3"]').check();
  cy.get('#select-class-example legend').click();
  cy.get('#hide-textbox').click();
  cy.get('#show-textbox').click();
  cy.get('[name="show-hide"]').should('be.visible');
  cy.get('a[href="#top"]').should('be.visible');
  cy.get('#gf-BIG td:nth-child(1) h3 a').should('have.text', 'Discount Coupons');
});