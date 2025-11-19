//<reference types="cypress" />
const { Given, When, Then, And } = require("cypress-cucumber-preprocessor/steps");

Given("eu acesso a página de solicitação de crédito", () => {
    cy.visit('/')
    //ou linha abaixo
    cy.visit('https://angelofdiasg.tech/qaprogramador/sacfunc/')
})

When("eu preencho todos os campos obrigatórios com dados válidos", () => {
   cy.get('#nome').type('jacinto')
   cy.get('#email').type('jacinto@a.com')
   cy.get('#renda').type('2000')
   cy.get('#cpf').type('123.456.789-01')
   cy.get('#credito').type('1000')
   //cy.get('[type="submit"]').click()
})

And("eu clico em Solicitar Crédito", () => {
    cy.get('[type="submit"]').click()
})
Then("o sistema irá informar que houve uma solicitação", () => {
    cy.get('#result').should('exist').should('be.visible')
})
When ("eu preencho os campos obrigatórios com dados válidos", () => {
    cy.get('#nome').type('jacinto')
    cy.get('#email').type('jacinto@a.com')
    cy.get('#renda').type('1000')
    cy.get('#cpf').type('123.456.789-01')
    cy.get('#credito').type('1000')
})
And ("eu preencho o valor da renda que aprove", () => {
    cy.get('#nome').type('Anjo')
    cy.get('#email').type('a@a.com')
    cy.get('#renda').type('2000')
    cy.get('#cpf').type('123.456.789-01')
    cy.get('#credito').type('1000')
})
//And ("eu preencho o valor da renda com {string}", (valor) => {
    //  cy.get('#nome').type('Anjo')
    // cy.get('#email').type('a@a.com')
    //cy.get('#renda').type(valor)
    // cy.get('#cpf').type('123.456.789-01')
    // cy.get('#credito').type('1000')
//})
And ("eu preencho o valor da renda que reprove", () => {
     cy.get('#nome').type('Anjo')
     cy.get('#email').type('a@a.com')
     cy.get('#renda').type('1000')
     cy.get('#cpf').type('123.456.789-01')
     cy.get('#credito').type('1000')
})
//And ("o sistema irá informar que a solicitação foi {string}", (status) => {
   //  cy.get('#nome').type('Anjo')
   //  cy.get('#email').type('a@a.com')
   //  cy.get('#renda').type(status)
   // cy.get('#cpf').type('123.456.789-01')
   //cy.get('#credito').type('1000')
//})

Then("o sistema irá informar que houve uma solicitação aprovada", () => {
    cy.get('#result').should('be.visible').should('contain', "APROVADA")
})
Then("o sistema irá informar que houve uma solicitaçao reprovada", () => {
    cy.get('#result').should('be.visible').should('contain', "REPROVADA")
})


And("alterar o valor da renda para 3000", () => {
    cy.fixture('solicitacaoCredito').then((dados) => {
        cy.get('#renda').clear().type(dados.usuarioAprovado.renda)
    })
})

And("alterar o valor da renda para 1000", () => {
    cy.get('#renda').clear().type('1000')
})

And("alterar o valor da renda para {string}", (valor) => {
    cy.get('#renda').clear().type(valor)
})

Then("o sistema irá informar que houve uma solicitação", () => {
    cy.get('#result').should('exist').should('be.visible')
})

Then("o sistema irá informar que a solicitação foi {string}", (status) => {
    cy.get('#result').should('be.visible').should('contain', status)
})

// ESTE É O NOVO STEP DEFINITION QUE USA FAKER
When(
  "eu preencho o formulário com dados aleatórios de cliente e uma renda de {string} e um crédito de {string}",
  (renda, credito) => {
    // 1. Chamamos a task 'generateUser' que definimos no cypress.config.js
    cy.task('generateUser').then((user) => {
      // 2. O .then() nos dá acesso ao objeto 'user' retornado pela task
      cy.log(`Usuário Gerado: ${user.nome} | ${user.email} | ${user.cpf}`);

      // 3. Usamos os dados do objeto 'user' e os parâmetros do step para preencher o formulário
      cy.get('#nome').type(user.nome);
      cy.get('#email').type(user.email);
      cy.get('#cpf').type(user.cpf);
      cy.get('#renda').type(renda);
      cy.get('#credito').type(credito);
    });
  }
);