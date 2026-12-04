// Você tem um carrinho de compras. Calcule o valor total da compra, considerando o preço e a quantidade de cada produto.

const carrinho = [
  { nome: "Mouse", preco: 50, quantidade: 2 },
  { nome: "Teclado", preco: 150, quantidade: 1 },
  { nome: "Monitor", preco: 1000, quantidade: 2 },
  { nome: "Headset", preco: 200, quantidade: 3 },
];

const valorTotal = carrinho.reduce(
  (acumulado, valor) => acumulado + valor.preco * valor.quantidade,
  0,
);

console.log(valorTotal);
