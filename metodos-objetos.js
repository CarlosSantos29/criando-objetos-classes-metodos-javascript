/// Criando objetos.

class formaDeBolo
{
    constructor(saborDaMassa, saborRecheio)
    {
        this.saborDaMassa = saborDaMassa
        this.saborRecheio = saborRecheio
    }

    escrever()// function
    {
        console.log(`Um delicioso bolo de ${this.saborDaMassa} com recheio de ${this.saborRecheio}`)
    }

    assar()
    {
        console.log("bolo assando de "+this.saborDaMassa)
    }
}

let boloFesta = new formaDeBolo("chocolate", "nutella")
let boloPremium = new formaDeBolo("baunilha", "coco")
boloFesta.escrever()
boloPremium.escrever()
boloPremium.assar()

//console.log(boloFesta.saborRecheio)
//console.log(boloFesta.saborDaMassa)