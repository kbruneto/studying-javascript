function Produto(nome, preco) {
  this.nome = nome;
  this.preco = preco;
}

Produto.prototype.desconto = function (percentual) {
  this.preco = this.preco - this.preco * (percentual / 100);
};

Produto.prototype.aumento = function (percentual) {
  this.preco = this.preco + this.preco * (percentual / 100);
};

const produto1 = new Produto("caneta", 5);
// produto1.desconto(100); (retorna 0, pois é um desconto de 100%)
produto1.aumento(100); // (duplica o valor, pois é um aumento de 100%)
console.log(produto1);

// ou seja, sem ter que rodar essas 2 funções a cada produto que é criado,
// conseguimos armazenar as funções como protótipo, e, caso haja necessidade
// de uso, está ali prontinha para ser usada.. aumento de performance absurdo,
// pois, não fica rodando de forma desnecessária essas funções
