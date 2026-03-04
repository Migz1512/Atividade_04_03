const rl = require('readline-sync')

const Prisma = require('./models/Prisma')
const Piramide = require('./models/Piramide')

let op = 0
do{
    console.log('|-------------------------------------------|')
    console.log('|-- 1 = Pirâmide ---------------------------|')
    console.log('|-- 2 = Prisma   ---------------------------|')
    console.log('|-------------------------------------------|')
    console.log('\n')

    op = Number(rl.question(`Qual a sua opcao: `))
    console.log(op)

    if(op === 1){
        let lado = Number(rl.question('Qual o valor do lado da piramide'))
        let altura = Number(rl.question('Qual o valor da altura da piramide'))
        let area = Number(rl.question('Qual o valor da area da piramide'))
    
        let piramide = new Piramide(lado, altura, area)
 
        let areaBase = piramide.calcularAreaBase()
        let volume = piramide.calcularVolume()

        console.log(`A area de base de uma pirâmide de lado ${lado}, altura ${altura}, area ${area} é ${areaBase.toFixed(3)}`)
        console.log(`O volume de uma pirâmide de lado ${lado}, altura ${altura}, area ${area} é ${volume.toFixed(3)}`)
    }else if(op === 2){
        let lado = Number(rl.question('Qual o valor do lado do prisma'))
        let altura = Number(rl.question('Qual o valor da altura do prisma'))
        let area = Number(rl.question('Qual o valor da area do prisma'))
    
        let prisma = new Prisma(lado, altura, area)
        
        let areaBase = prisma.calcularAreaBase()
        let volume = prisma.calcularVolume()

        console.log(`A area de base de uma prisma de lado ${lado}, altura ${altura}, area ${area} é ${areaBase.toFixed(3)}`)
        console.log(`O volume de uma prisma de lado ${lado}, altura ${altura}, area ${area} é ${volume.toFixed(3)}`)
    
    }else{
        console.log('Opção Inválida! Digite Novamente!')
    }






}while(op !== 0)
    console.log('Fim do programa')