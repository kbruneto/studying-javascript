// Crie um novo array contendo apenas os funcionários que são maiores de idade e possuem salário superior a R$ 2.000.

const funcionarios = [
  { nome: "Lucas", idade: 17, salario: 2500 },
  { nome: "Pedro", idade: 25, salario: 3500 },
  { nome: "Maria", idade: 30, salario: 1800 },
  { nome: "Ana", idade: 22, salario: 4500 },
  { nome: "Joao", idade: 18, salario: 2000 },
];

const filterFuncionarios = funcionarios.filter(
  (v) => v.idade >= 18 && v.salario > 2000,
);

console.log(filterFuncionarios);
