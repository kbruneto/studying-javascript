function Produto(n, p, e) {
  Object.defineProperty(this, "nome", {
    configurable: true,
    enumerable: true,
    writable: true,
    value: n,
  });

  Object.defineProperty(this, "preco", {
    configurable: true,
    enumerable: true,
    writable: true,
    value: p,
  });

  Object.defineProperty(this, "estoque", {
    configurable: true,
    enumerable: true,
    get: function () {
      return e;
    },

    set: function (valor) {
      if (typeof valor !== "number") {
        console.log("deu merdaa");
        return;
      }

      e = valor;
    },

    // writable: false, (não precisamos ao usar getter e setter)
    // value: e, (não precisamos ao usar getter e setter)
  });
}

const o1 = new Produto("concha", 22, 10);
o1.estoque = 293289;
console.log(o1.estoque);

// get = define o valor
// set = intercepta o valor enviado, faz validação, etc... (valor alterado)
