function Pessoa(n, s) {
  this.nome = n;
  this.sobrenome = s;
  // this.nomeCompleto = () => this.nome + ' ' + this.sobrenome
  // o problema de usarmos a função aqui, sem ser usada como protótipo, é que
  // toda vez que uma nova pessoa for criada/usada, ela passa esse método, e isso
  // pode gerar sobrecarga no código, visto que a função é criada toda vez que
  // Pessoa() é chamada..
  // por isso, funções construtoras automáticamente tem um protótipo, e pode ser usado
  // ao criarmos a mesma.
}

Pessoa.prototype.nomeCompleto = function () {
  return this.nome + " " + this.sobrenome;
};

const pessoa1 = new Pessoa("Kaique", "Roberto");
const pessoa2 = new Pessoa("Roberto", "Duarte");

console.log(pessoa1.nomeCompleto());

// isso melhora a performance pois a 'Pessoa' não tem mais que criar o método
// ela simplesmente usa o método do pai, CASO seja chamado.. não é criado
// TODA VEZ que se cria uma nova função Pessoa

// CADEIA:
// pessoa1 --> pessoa1.prototype --> Object.prototype
//                                 ('pai' de todos objs)
