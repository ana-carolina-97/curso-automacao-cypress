import {
  Given as Dado,
  When as Quando,
  Then as Entao,
} from "cypress-cucumber-preprocessor/steps";
import enterInsurantData_page from "../pages/EnterInsurantData_page";

Quando("preencho o formulário Enter Insurant Data", () => {
  enterInsurantData_page.preencherPrimeiroNome();
  enterInsurantData_page.preencherUltimoNome();
  enterInsurantData_page.preencherDataDeAniversario();
  enterInsurantData_page.preencherGenero();
  enterInsurantData_page.preencherEndereco();
  enterInsurantData_page.preencherPais();
  enterInsurantData_page.preencherCodigoPostal();
  enterInsurantData_page.preencherCidade();
  enterInsurantData_page.preencherEmprego();
  enterInsurantData_page.preencherHobbie();
  enterInsurantData_page.preencherBotaoNext2();
});
