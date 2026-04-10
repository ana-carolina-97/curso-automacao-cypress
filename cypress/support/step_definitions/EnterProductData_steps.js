import {
  Given as Dado,
  When as Quando,
  Then as Entao,
} from "cypress-cucumber-preprocessor/steps";
import enterInsurantData_page from "../pages/EnterProductData_page";
import EnterProductData_page from "../pages/EnterProductData_page";

Quando("preencho o formulário Enter Product Data", () => {
  EnterProductData_page.preencherDataInicio();
  EnterProductData_page.preencherGarantia();
  EnterProductData_page.preencherMerito();
  EnterProductData_page.preencherSeguroDeDanos();
  EnterProductData_page.preencherProdutosOpcionais();
  EnterProductData_page.preencherCortesiaCarro();
  EnterProductData_page.preencherBotaoNext3();
});
