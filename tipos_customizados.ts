//criando o tipo customizável

type aluno = {
    nome: string;
    cursos?: string[]; //a ? deixa o campo opcional
    idade: number;

}

const alunos: aluno[] = [
    {
    nome: "Gabriel",
    cursos: ["front-end", "analise de dados"],
    idade: 25,
    },
    {
    nome: "Helena",
    cursos: ["marketing", "gestão comercial"],
    idade: 25,
    },
]

//adicionando um novo aluno

const novoAluno: aluno = {
    nome: "João",
    idade: 56,
}


//exibindo um aluno
function exibeAluno(aluno: aluno) {
    console.log(aluno.nome)
}