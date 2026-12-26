function Produto(n, p) {
  this.nome = n;
  this.preco = p;
}

Produto.prototype.aumento = function (valor) {
  this.preco += valor;
};
Produto.prototype.desconto = function (valor) {
  this.preco -= valor;
};

function Camiseta(nome, preco, cor) {
  Produto.call(this, nome, preco);
  this.cor = cor;
}

Camiseta.prototype = Object.create(Produto.prototype); // 'herda'(delega) o protótipo de produto, ou seja, camiseta não sabia como criar
// um produto, mas, agora ela sabe..

Camiseta.prototype.constructor = Camiseta; // para não usarmos literalmente a função construtora 'Produto'
