const numbers = [5, 10, 60, 80, 1, 2, 3, 4, 5, 8, 7, 11, 15, 22, 27];

// DESAFIO (minha solução):
// a soma do dobro de todos os pares:
const somaDobroPares = numbers.reduce((a, v) => {
  if (v % 2 === 0) {
    const dobro = v * 2;
    return a + dobro;
  }

  return a;
}, 0);

console.log(somaDobroPares);

// DESAFIO:
// a soma do dobro de todos os pares:
// como o professor fez:

const somaDobroParesProf = numbers
  .filter((v) => v % 2 === 0)
  .map((v) => v * 2)
  .reduce((ac, v) => ac + v);

console.log(somaDobroParesProf);

// FUNÇÕES DE FORMA SEPARADA:
// filtrar os pares
const filtrarPares = numbers.filter((v) => v % 2 === 0);
console.log(filtrarPares);

// dobrar os valores

const dobrarValores = numbers.map((v) => v * 2);
console.log(dobrarValores);

// somar tudo

const somarTudo = numbers.reduce((a, v) => a + v);
console.log(somarTudo);
