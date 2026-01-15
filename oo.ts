/*criando classe com javascript

class Pessoa {
    constructor(nome){
        this.nome = nome;
    }
}*/

//criando classe com typescript]

class Pessoa {
    nome: string;
    renda?: number;

    constructor(nome:string, renda: number){
        this.nome = nome;
        this.renda = renda;
    }

    dizOla(): string {
        return `${this.nome} disse oi`;
    }
}
/////////////////////////////////////////////////

class ContaBancaria {
    protected saldo: number = 0;
    public numeroConta: number;

    constructor(numeroDaConta: number) {
        this.numeroConta = numeroDaConta;
    }

    static retornaNumeroDoBanco(){
        return 125;
    }

    protected getSaldo() {
        return this.saldo;
    }

    depositar(valor:number) {
        this.saldo += valor;
    }
}

class ContaBancariaPessoaFisica extends ContaBancaria{ //classe herdeira
    depositar(valor: number): void {
        this.saldo = valor * 2;
    }
}

const contaDoGabriel = new ContaBancariaPessoaFisica(123456)
/*contaDoGabriel.*/
ContaBancaria.retornaNumeroDoBanco() //uso do static

//modificadores:
//private - acesso apenas na classe
//protected - acesso dentro da classe e das herdeiras
//public - acesso em todos os níveis
//static - membro estático pertence a classe, não a instância 

