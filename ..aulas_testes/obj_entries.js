const objeto = { nome: "caneta", cor: "azul", preco: 1.99, material: "tubo" };

console.log(Object.entries(objeto)); // separa as chaves + valores em arrays

// ponto positivo: podemos desestruturar esses arrays
for (let [chave, valor] of Object.entries(objeto)) {
  console.log(`o nome da chave é: ${chave}, e o valor é: ${valor}`);
}
