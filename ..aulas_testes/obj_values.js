const produto = { nome: "caneta", cor: "preta", preco: 1.99 };

// Object.values é igual o keys, porém em vez das chaves mostra o valor (dãããr)

console.log(Object.values(produto)); // mostra o valor das chaves do produto (array)
console.log(Object.values(produto.nome)); // mesma coisa, porém, cria um array separando por index o valor dentro da chave 'nome'
