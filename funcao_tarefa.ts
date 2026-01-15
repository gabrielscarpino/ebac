// Função de multiplicação
function multiplicar(a: number, b: number): number {
  return a * b;
}

// Função de saudação
function saudacao(nome: string): string {
    return "Olá " + nome;
}


const resultado = multiplicar(5, 3);
console.log(resultado); // 15

const mensagem = saudacao("Gabriel");
console.log(mensagem); // Olá Gabriel
