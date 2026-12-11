const produto = { nome: "caneta", cor: "azul" };

Object.freeze(produto); // impossibilita de alterar qualquer coisa dentro do objeto (freeze = congela o objeto, dãããr)
produto.nome = "estojo";

console.log(produto);
