import {
  Given as Dado,
  When as Quando,
  Then as Entao,
} from "cypress-cucumber-preprocessor/steps";
import enterVehicleData_page from "../pages/EnterVehicleData_page";

const url = Cypress.config("baseUrl");

Dado("que eu esteja na página Automobile Insurance", () => {
  cy.visit(url);
});

Quando("preencho o formulário Enter Vehicle Data", () => {
  enterVehicleData_page.preencherMarcaVeiculo();
  enterVehicleData_page.preencherModeloVeiculo();
  enterVehicleData_page.preencherCCVeiculo();
  enterVehicleData_page.preencherKMVeiculo();
  enterVehicleData_page.preencherFabricacaoVeiculo();
  enterVehicleData_page.preencherNumerodeLugaresVeiculo();
  enterVehicleData_page.preencherDirecaoVeiculo();
  enterVehicleData_page.preencherNumerodeLugaresVeiculo2();
  enterVehicleData_page.preencherCombustivelVeiculo();
  enterVehicleData_page.preencherKgSuportadoVeiculo();
  enterVehicleData_page.preencherTotalKgSuportadoVeiculo();
  enterVehicleData_page.preencherPrecoVeiculo();
  enterVehicleData_page.preencherLicencaVeiculo();
  enterVehicleData_page.preencherKmPorAnoVeiculo();
  enterVehicleData_page.preencherBotaoNext1();
});
