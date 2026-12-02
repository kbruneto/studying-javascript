// retorne a pessoa mais velha

const pessoas = [
  { nome: "Luiz", idade: 62 },
  { nome: "Fernando", idade: 75 },
  { nome: "Maria", idade: 15 },
  { nome: "Kaique", idade: 22 },
  { nome: "Daniele", idade: 66 },
  { nome: "Danilo", idade: 45 },
  { nome: "Joaquina", idade: 86 },
  { nome: "Josimar", idade: 27 },
];

const maisVelha = pessoas.reduce((a, v) => {
  if (a.idade > v.idade) return a;
  return v;
});

console.log(maisVelha.nome);
