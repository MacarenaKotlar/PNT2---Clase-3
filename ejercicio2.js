// a)

const frutas = ["Banana", "Manzana", "Naranja", "Durazno", "Uva"];
console.log(frutas);

frutas.unshift("Arándano");
frutas.push("Frutilla");
console.log(frutas);

// b)

const numeros = [1, 2, 3, 4, 5];
console.log(numeros);

const dobles = [];

for(let i = 0; i < numeros.length; i++){
    dobles.push(numeros[i]*2);
}

console.log(dobles);

// c)

const colores1 = ["rojo", "naranja", "amarillo"];
const colores2 = ["verde", "azul"];
const colores3 = colores1.concat(colores2);

console.log(colores3);

// d)

const elementos = ["Arándano", "Banana", "Manzana", "Naranja", "Durazno", "Uva"];
elementos.shift();
elementos.pop();

console.log(elementos);

/*
Para no modificar el array original, se usa el método slice:
*/

const elementos2 = ["Arándano", "Banana", "Manzana", "Naranja", "Durazno", "Uva"];
const elementos3 = elementos2.slice(1, elementos2.length - 1);

console.log(elementos2);
console.log(elementos3);