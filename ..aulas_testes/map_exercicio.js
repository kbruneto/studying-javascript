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

const newPessoas = pessoas.map((v, i) => {
  return `Id: ${i} -> Nome: ${v.nome}`;
});

console.log(newPessoas);
