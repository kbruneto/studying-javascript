const numbers = [5, 10, 60, 80, 1, 2, 3, 4, 5, 8, 7, 11, 15, 22, 27];

const mapNumbers = numbers.map((v) => {
  return v * 2;
});

console.log(mapNumbers);

// map cria um novo array com base no array que está mapeando, e fazendo o que foi escrito como função, exemplo acima ^ (passa por todos os números múltiplicando-os por 2)
// diferença do filter, é que o filter ele retorna sempre um array com número IGUAL OU MENOR do array "pai" e não é possível alterar nenhum valor.
