//<reference types="cypress" />
const { Given, When, Then } = require('cypress-cucumber-preprocessor/steps');

Given('eu acesso a página de solicitação de crédito', () => {
    cy.visit('https://angelofdiasg.tech/qaprogramador/sacfunc/');
});

When('eu preencho todos os campos obrigatórios com dados válidos', () => {
    cy.get('#nome').type('Anjo');
    cy.get('#email').type('anjo@test.com');
    cy.get('#renda').type('2000');
    cy.get('#cpf').type('123.456.789-01');
    cy.get('#credito').type('1000');
});

When('eu preencho os campos obrigatórios com dados válidos', () => {
    cy.get('#nome').type('Anjo');
    cy.get('#email').type('anjo@test.com');
    cy.get('#cpf').type('123.456.789-01');
    cy.get('#credito').type('1000');
});

When('eu preencho o valor da renda que aprove', () => {
    cy.get('#renda').type('3000');
});

When('eu preencho o valor da renda que reprove', () => {
    cy.get('#renda').type('1000');
});

When('eu clico em Solicitar Crédito', () => {
    cy.get('[type="submit"]').click();
});

Then('o sistema irá informar que houve uma solicitação', () => {
    cy.get('#result').should('exist').should('be.visible');
});

Then('o sistema irá informar que houve uma solicitação aprovada', () => {
    cy.get('#result').should('be.visible').should('contain', 'APROVADA');
});

Then('o sistema irá informar que houve uma solicitaçao reprovada', () => {
    cy.get('#result').should('be.visible').should('contain', 'REPROVADA');
});