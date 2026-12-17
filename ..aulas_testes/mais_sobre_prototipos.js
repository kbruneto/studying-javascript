const objA = {
  chaveA: "A",
};

const objB = {
  chaveB: "B",
};

Object.setPrototypeOf(objB, objA); // define o prototipo do 'objeto B' como 'objeto A'..
console.log(objB.chaveA); // com isso, consigo acessar as chaves (inclusive funções) do 'objeto A' pelo 'objeto B'

// e assim em diante, com protótipos consigo fazer uma cadeia passando por diversos objetos
// de acordo com a necessidade do meu sistema

// porém, não é recomendado que se mexa nos protótipos como 'setters', e se quisermos usar um protótipo,
// podemos usar 'getters' (getPrototypeOf(objeto))
