// objeto literal:
const pessoa = {
  nome: "Kaique",
  sobrenome: "Bruneto",
  idade: 22,
};

// objeto construtor
const pessoa1 = new Object();
pessoa1.nome = "Kaique";
pessoa1.sobrenome = "Bruneto";
pessoa1.idade = 22;

console.log(pessoa, pessoa1); // mesmo resultado

// pq é interessante usar objeto construtor? (em algumas situações)
// exemplo: calcular data de nascimento

const pessoa2 = new Object();
pessoa2.nome = "Kaique";
pessoa2.idade = 22;
//não funciona arrow function vvvv
pessoa2.getDataNascimento = function () {
  const dataAtual = new Date();
  return dataAtual.getFullYear() - this.idade; // o this referencia exatamente essa pessoa
};

console.log(pessoa2.getDataNascimento());
