
function  Esporte(esporte, time){
    this.esporte = esporte;
    this.time = time;
    this.dizEsporte = function(){
        console.log(this.esporte + " é o meu esporte favorito")
}
}

function Pessoa (nome, esporte, time){
    this.nome = nome;
    this.dizOi = function(){
        console.log("Olá, me chamo " + this.nome )
    }
    Esporte.call(this, esporte, time);
}

function Pet (nomepet, esporte, time){
    this.nomepet = nomepet;
    this.dizOi = function(){
        console.log("Olá, me chamo " + this.nomepet )
    }
        Esporte.call(this, esporte, time);
}



const pessoa1 = new Pessoa ('Gabriel', 'futebol','palmeiras');
const pessoa2 = new Pessoa ('Helena', 'vôlei','palmeiras');
const pet1 = new Pet ('Simba', 'basquete','celtics');

pessoa1.dizOi();
pessoa1.dizEsporte();
pessoa2.dizOi();
pessoa2.dizEsporte();
pet1.dizOi();
pet1.dizEsporte();
