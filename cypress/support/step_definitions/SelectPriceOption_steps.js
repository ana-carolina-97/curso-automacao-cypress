import {Given as Dado, When as Quando, Then as Entao } from "cypress-cucumber-preprocessor/steps";
import SelectPriceOption_page from '../pages/SelectPriceOption_page';


Quando('escolho a opção desejada no formulario Select Price Option', () => {
SelectPriceOption_page.preencherValorCotacao();
SelectPriceOption_page.preencherBotaoNext4();


}






);

