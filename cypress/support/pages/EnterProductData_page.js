const elements = require('../elements/EnterProductData_elements').enterProductData_elements

class enterProductData_page {
    preencherDataInicio(){
        cy.get(elements.dataInicio).type('06/10/2026')
    }
    
    preencherGarantia(){
        cy.get(elements.seguro).select('3000000')

    }
    preencherMerito(){
        cy.get(elements.classificacaoDeMerito).select('Super Bonus')

    }
     preencherSeguroDeDanos(){
        cy.get(elements.seguroDeDanos).select('Full Coverage')

    }

    preencherProdutosOpcionais(){
        cy.xpath(elements.produtosOpcionais).click()
    }

     preencherCortesiaCarro(){
        cy.get(elements.cortesiaCarro).select('Yes')

    }
    preencherBotaoNext3(){
        cy.get(elements.botaoNext3).click()
    }


}

export default new enterProductData_page ()