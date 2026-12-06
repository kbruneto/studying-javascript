// para usar freeze mas sem ser em uma função inteira:
// apenas uma propriedade? .defineProperty()
// duas ou mais propriedades? .defineProperties()

function Produto(nome, preco, estoque) {
  this.nome = nome; // a variável é publica, podemos acessar de fora desse objeto
  this.preco = preco;
  // estoque ainda não é acessavel de fora
  Object.defineProperty(this, "estoque", {
    configurable: false, // pode reconfigurar as propriedades da variável??
    value: estoque, // determina o valor, nesse caso, é o valor passado pela prop
    writable: false, // pode alterar o valor??
    enumerable: false, // a chave é mostrada quando consultamos as chaves desse objeto???
  });
}

const p1 = new Produto("camiseta", 20, 3);
console.log(p1);
console.log(Object.keys(p1));
// estoque não aparece nas consultas
// mas, se eu consultar diretamente ele, aparece o valor:
console.log(p1.estoque);

// defineProperties é basicamente a mesma coisa, porém,
// você cria diversas propriedades, exemplo:

function Produto2(n, p) {
  Object.defineProperties(this, {
    nome: {
      enumerable: true,
      value: n,
    },
    preco: {
      enumerable: true,
      value: p,
    },
  });
}

const p2 = new Produto2("pao", 27);
console.log(p2);

// é muito mais verboso, porém, há muita vantagem
// em ter absoluto controle das propriedades
// em determinados casos
