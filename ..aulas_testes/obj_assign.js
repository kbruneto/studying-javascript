const objeto = { nome: "caneta", preco: 22 };

// assim como usar o spread operator, o assign mantem os valores iniciais do objeto
// porém, é muito melhor usar spread operator, muito mais simples
const assignObjeto = Object.assign({}, objeto, { cor: "azul" });
const novoObjeto = {
  ...objeto,
  material: "tubo",
};

objeto.nome = "lalala";

console.log(objeto, assignObjeto, novoObjeto);
