const elements = require('../elements/EnterVehicleData_elements').enterVehicleData_elements

class enterVehicleData_page {

    preencherMarcaVeiculo(){
        cy.get(elements.make).select('Nissan')
    }

    preencherModeloVeiculo(){
        cy.get(elements.model).select('Motorcycle')
    }

    preencherCCVeiculo(){
        cy.get(elements.cylindercapacity).type('600')
    }

    preencherKMVeiculo(){
        cy.get(elements.enginerPerformance).type('120')
    }

    preencherFabricacaoVeiculo(){
        cy.get(elements.dateOfManufacture).type('05/20/2025')
    }

    preencherNumerodeLugaresVeiculo(){
        cy.get(elements.numberOfSeats).select('5')
    }

    preencherDirecaoVeiculo(){
        cy.xpath(elements.rightHandDrive).click();
    }

      preencherNumerodeLugaresVeiculo2(){
        cy.get(elements.numberOfseats2).select('3')
        
    }

    preencherCombustivelVeiculo(){
        cy.get(elements.fuelType).select('Diesel')
    }

     preencherKgSuportadoVeiculo(){
        cy.get(elements.payload).type('1000')
}

     preencherTotalKgSuportadoVeiculo(){
        cy.get(elements.totalWheight).type('20000')
}

    preencherPrecoVeiculo(){
        cy.get(elements.listPrice).type('50000')
}
    preencherLicencaVeiculo(){
        cy.get(elements.licencePlateNumber).type('A1B34500')
}

  preencherKmPorAnoVeiculo(){
        cy.get(elements.annualMileage).type('2000')
}

  preencherBotaoNext1(){
        cy.get(elements.botaoNext1).click('')
}


}

export default new enterVehicleData_page()