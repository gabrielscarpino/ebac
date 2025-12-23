/*encapsulamento = segurança*/
/* capacidade de tornar as funções públicas ou privadas*/

function Pessoa (nome){
    this.nome = nome;
    this.dizOi = function(){
        console.log(this.nome + " diz olá")
    }
}

function Funcionario(nome,cargo,salario){
    this.cargo = cargo;
    /*this.salario = salario;*/
    let _salario = salario; /*atributo privado _*/
    this.getSalario = function (){
        /*return _salario*//*retorna o valor do salário*/
        return `O salário de ${this.nome} é ${_salario}`;
    }
    this.setSalario =function(valor){
        if(typeof valor === 'number'){ /*validando que o valor precisa ser númerico*/
            _salario =valor/*função para modificar o salário*/
        }
    }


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
funcionario1.setSalario(7000); /*muda o valor do salário*/
console.log(funcionario1.getSalario())/*mostra o salário*/
