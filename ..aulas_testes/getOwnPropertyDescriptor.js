const objeto = { nome: "caneta", cor: "preta", preco: 1.99 };

console.log(Object.getOwnPropertyDescriptor(objeto, "nome"));
// mostra como está configurada a propriedade
// (aprendemos a configurar com defineProperty/defineProperties)

console.log(Object.getOwnPropertyDescriptors(objeto));
// mostra como estão configuradas todas as propriedades do objeto
// ** não precisa passar o nome específico da propriedade no segundo parametro
