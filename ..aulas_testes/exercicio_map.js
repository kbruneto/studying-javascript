// Você tem um array de produtos. Crie um novo array contendo os mesmos produtos, mas com seus preços aumentados em 10%.

const produtos = [
  { nome: "Mouse", preco: 50 },
  { nome: "Teclado", preco: 150 },
  { nome: "Monitor", preco: 1000 },
  { nome: "Headset", preco: 200 },
];

const produtosInflacionados = produtos.map((v) => v.preco * 1.1);

console.log(produtosInflacionados);
