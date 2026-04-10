const elements = require("../elements/SendQuote_elements").SendQuote_elements;

class SendQuote_page {
  preencherCampoEmail() {
    cy.get(elements.campoEmail).type('anacarol.pe@yahoo.com');
  }
  preencherCampoTelefone() {
    cy.get(elements.campoTelefone).type('5581998210125');
  }

  preencherCampoUsuario() {
    cy.get(elements.campoUsuario).type('Anita');
  }

  preencherCampoSenha() {
    cy.get(elements.campoSenha).type('Pandora@1');
  }

  preencherCampoConfirmarSenha() {
    cy.get(elements.campoConfirmacaoSenha).type('Pandora@1');
  }
  preencherBotaoSendEmail() {
    cy.get(elements.campoBotaoSendEmail).should('exist').click();
  }
  validarMensagemDeSucesso() {
    cy.xpath(elements.mensagemDeSucesso, { timeout: 10000 }).should('exist').should('contain', 'Sending e-mail success!');
  }
}

export default new SendQuote_page();
