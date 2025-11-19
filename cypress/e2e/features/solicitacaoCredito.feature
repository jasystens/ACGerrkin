#language: pt

Funcionalidade: Solicitação de crédito - Aprovação e Reprovação
    Descrição da Funcionalidade: Cenários voltados para os -caminhos felizes- da solicitação de crédito

Cenário: Validação dos campos obrigatórios
    Dado eu acesso a página de solicitação de crédito
    Quando eu preencho todos os campos obrigatórios com dados válidos
    E eu clico em Solicitar Crédito
    Então o sistema irá informar que houve uma solicitação

#Cenário: Validação da aprovacao de credito
    #Dado eu acesso a página de solicitação de crédito
    #Quando eu preencho os campos obrigatórios com dados válidos
    #E eu preencho o valor da renda que aprove
    #E eu clico em Solicitar Crédito
    #Então o sistema irá informar que houve uma solicitação aprovada

Cenário: Validação da aprovacao de credito
    Dado eu acesso a página de solicitação de crédito
    Quando eu preencho os campos obrigatórios com dados válidos
    E eu preencho o valor da renda que aprove
    E eu clico em Solicitar Crédito
    Então o sistema irá informar que houve uma solicitação aprovada

Cenário: Validação da reprovacao de credito
    Dado eu acesso a página de solicitação de crédito
    Quando eu preencho os campos obrigatórios com dados válidos
    E eu preencho o valor da renda que reprove
    E eu clico em Solicitar Crédito
    Então o sistema irá informar que houve uma solicitaçao reprovada