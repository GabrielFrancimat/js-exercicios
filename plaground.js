let numeros = [1, 2, 3, 4, 5, 6, 7, 8];
let listaOrdenada = [];
let listaOrdenadaInversa = [];

function ordenarLista(lista, tipo) {
  if (tipo === "normal") {
    for (let i = 0; i < numeros.length; i++) {
      lista.push(numeros[i]);
    }

    return lista;
  } else if (tipo === "inverso") {
    for (let i = numeros.length - 1; i >= 0; i--) {
      lista.push(numeros[i]);
    }
    return lista;
  }
}

console.log(ordenarLista(listaOrdenada, "normal"));
console.log(ordenarLista(listaOrdenadaInversa, "inverso"));
