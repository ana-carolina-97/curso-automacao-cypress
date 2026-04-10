const elements = require('../elements/SelectPriceOption_elements').SelectPriceOption_elements

class SelectPriceOption_page {
    preencherValorCotacao(){
        cy.xpath(elements.valorcotacao).click()
    }
    preencherBotaoNext4(){
        cy.get(elements.botaoNext4).click()
}

    

}

export default new SelectPriceOption_page()