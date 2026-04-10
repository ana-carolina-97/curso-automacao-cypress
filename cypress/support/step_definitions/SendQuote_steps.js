import {
  Given as Dado,
  When as Quando,
  Then as Entao,
} from "cypress-cucumber-preprocessor/steps";
import SendQuote_page from "../pages/SendQuote_page";

Quando("preencho o formulário Send Quote clicando no botão Send", () => {
  SendQuote_page.preencherCampoEmail();
  SendQuote_page.preencherCampoTelefone();
  SendQuote_page.preencherCampoUsuario();
  SendQuote_page.preencherCampoSenha();
  SendQuote_page.preencherCampoConfirmarSenha();
  SendQuote_page.preencherBotaoSendEmail();
});

Quando("devo validar a mensagem de sucesso exibida na tela", () => {
  SendQuote_page.validarMensagemDeSucesso();
});
