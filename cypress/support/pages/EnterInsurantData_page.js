const elements = require('../elements/EnterInsurantData_elements').enterInsurantData_elements

class enterInsurantData_page {

    preencherPrimeiroNome(){
        cy.get(elements.primeiroNome).type('Carolina')
    }

    preencherUltimoNome(){
        cy.get(elements.ultimoNome).type('Amorim')
    }

     preencherDataDeAniversario(){
        cy.get(elements.dataAniversario).type('10/22/1997')
    }

    preencherGenero(){
        cy.xpath(elements.genero).click();
    }
 preencherEndereco(){
        cy.get(elements.endereco).type('Rua Amazonita')
    }

     preencherPais(){
        cy.get(elements.pais).select('Brazil')
    }
    
     preencherCodigoPostal(){
        cy.get(elements.codigoPostal).type('52060460')
    }

     preencherCidade(){
        cy.get(elements.cidade).type('Recife')
    }
      preencherEmprego(){
        cy.get(elements.emprego).select('Employee')
    }

     preencherHobbie(){
        cy.xpath(elements.hobbie).click()
    }

    preencherBotaoNext2(){
        cy.get(elements.botaoNext2).click()
    }



}

export default new enterInsurantData_page ()