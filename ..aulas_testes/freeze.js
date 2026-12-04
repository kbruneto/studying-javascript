function Pessoa(n, s) {
  this.nome = n;
  this.sobrenome = s;

  Object.freeze(this);
}

pessoa1 = new Pessoa("Kaique", "Bruneto");
// como tem o freeze no this, não é possível mais fazer alterações:
delete pessoa1.nome;
pessoa1.sobrenome = "Duarte";

console.log(pessoa1);
