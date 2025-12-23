/*função*/

/*const carroDaMaria = {
    marca:'fiesta',
    modelo: 'sedan',
    anoFabricacao: 2025,
    anoModelo: 2026

}*/ /*Objeto criado de forma não funcional*/

function Carro(marca, modelo, anoDeFabricacao, anoModelo) { /* função construtora*/
    this.marca = marca;
    this.modelo = modelo;
    this.anoDeFabricacao = anoDeFabricacao;
    this.anoModelo = anoModelo;
    this.acelerar = function(){
        console.log("acelerar");
    }
}

/*consultas*/
/*1*/
const carroDoGabriel = new Carro("ford","bronco","2025","2026");/*instância*/
console.log(carroDoGabriel);
console.log(typeof carroDoGabriel);
console.log(carroDoGabriel instanceof Carro);
console.log(carroDoGabriel.marca);
console.log(carroDoGabriel['modelo']);

/*2*/
function exibeAtributo (nomeAtributo){
    console.log(carroDoGabriel[nomeAtributo])
}
exibeAtributo('marca');

/*3*/
carroDoGabriel ['cor'] = 'verde'

if(carroDoGabriel['cor']){
    console.log('Esse carro possui uma cor')
}

if('cor' in carroDoGabriel){
    console.log('Esse carro possui uma cor 2')
}

/*4*/
console.log(Object.keys(carroDoGabriel));/*exibe os atributos*/
console.log(Object.keys(carroDoGabriel).length); /*Número de atributos*/
console.log(Object.values(carroDoGabriel)); /*exibe os valores dos atributos*/

