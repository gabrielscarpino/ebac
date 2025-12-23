/*herança = valores herdados*/ /*.call*/
/* capacidade de uma função construtora chamar outra função construtora e assim herdar seus atributos*/

function Pessoa (nome){
    this.nome = nome;
    this.dizOi = function(){
        console.log(this.nome + " diz olá")
    }
}

function Funcionario(nome,cargo,salario){
    this.cargo = cargo;
    this.salario = salario;
    this.dizCargo = function(){
        console.log(this.cargo + " é o meu cargo")
}


Pessoa.call(this, nome);
}

/*const pessoa1 = new Pessoa ('Gabriel')*/
const funcionario1 = new Funcionario ('Gabriel','assistente','3000');


/*console.log(pesso1)
console.log(funcionario1)*/
funcionario1.dizOi();
funcionario1.dizCargo();
