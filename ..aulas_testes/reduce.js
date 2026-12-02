const numbers = [5, 10, 60, 80, 1, 2, 3, 4, 5, 8, 7, 11, 15, 22, 27];

// como eu fiz sem acompanhar a aula:

const total1 = numbers.reduce((a, v) => a + v);
console.log(total1);

// como o professor fez:

const total = numbers.reduce((a, v) => {
  a += v;
  console.log(a, v);
  return a;
}, 0);

console.log(total);

// retornar apenas valores pares (filter com reduce)

const pares = numbers.reduce((a, v) => {
  if (v % 2 === 0) {
    a.push(v);
  }
  return a;
}, []);

console.log(pares);
