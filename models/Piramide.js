class Piramide{
    constructor(lado = 1, altura = 1, area = 1){
        this.lado = lado
        this.altura = altura
        this.area = area
    }

    calcularAreaBase(){
        return ((this.lado ** 2) * (Math.sqrt(3))) / 4 
    }

    calcularVolume(){
        return (1 / 3) * this.altura * this.area
    }
}
module.exports = Piramide