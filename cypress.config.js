const { defineConfig } = require("cypress");
const { faker } = require('@faker-js/faker');
const cucumber = require("cypress-cucumber-preprocessor").default;

module.exports = defineConfig({
  e2e: {
    specPattern: "cypress/e2e/features/*.feature",
    baseUrl: 'https://angelofdiasg.tech/qaprogramador/sacfunc/',
    video: false,
    screenshotOnRunFailure: true,
    setupNodeEvents(on, config) {
      on("file:preprocessor", cucumber());

      // 2. Definimos nossas tasks aqui, dentro do setupNodeEvents
      on('task', {
        // Criamos uma task chamada 'generateUser'
        generateUser() {
          // O Faker não tem um gerador de CPF nativo, então criamos uma função simples para isso
          const generateCpf = () => {
            let cpf = '';
            for (let i = 0; i < 11; i++) {
              cpf += Math.floor(Math.random() * 10);
            }
            return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');

            // Alternativa com slice (também funciona e é bem legível):
            // return `${cpf.slice(0, 3)}.${cpf.slice(3, 6)}.${cpf.slice(6, 9)}-${cpf.slice(9, 11)}`;
          };

          // A task retorna um objeto com todos os dados gerados
          return {
            nome: faker.name.fullName(),
            email: faker.internet.email().toLowerCase(),
            cpf: generateCpf(),
          };
        },
      });
      
      // Carrega o arquivo de configuração por ambiente (sem usar fs explícito)
      const version = (config.env && config.env.version) || 'qa';

      try {
        const fileEnv = require(`./cypress/config/${version}.json`);
        // Mesclar em vez de sobrescrever para não perder variáveis passadas via CLI
        config.env = Object.assign({}, config.env || {}, fileEnv);

        if (config.env.baseUrl) {
          config.baseUrl = config.env.baseUrl;
        }

        if (config.env.browserUrl) {
          config.browserUrl = config.env.browserUrl;
        }
      } catch (err) {
        // Se o arquivo não existir ou houver erro de parse, mantemos config.env existente
        // e emitimos um aviso legível.
        // Não usamos throw aqui para evitar quebrar a inicialização do Cypress.
        // eslint-disable-next-line no-console
        console.warn(
          `[cypress.config] não foi possível carregar ./cypress/config/${version}.json — usando config.env existente. (${err && err.message})`
        );
      }

      return config;
    },
  },
});