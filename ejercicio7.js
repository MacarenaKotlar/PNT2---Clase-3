// a)

const sumar = (...numeros) => {
    let suma = 0;

    for(let i = 0; i < numeros.length; i++){
        suma += numeros[i];
    }

    return suma;
}

const suma = sumar(1, 2, 3);
console.log(suma);

// b)

const enocntrarNumeroMax = (numeros) => Math.max(...numeros);
const numeros = [1, 2, 3, 4, 5];
const numeroMax = enocntrarNumeroMax(numeros);

console.log(numeroMax);

// c)

const objeto1 = {nombre: "Objeto", color: "naranja", dato: "Es un objeto"};
const objeto2 = {altura: 3, peso: 10};
const objeto3 = {...objeto1, ...objeto2};

console.log(objeto3);

// d)

const aplanarArray = (array) =>{
    return array.flat(...array);
}

const arrayConSubArrays = [1, [2, 3], [4]];


const otroArray = aplanarArray(arrayConSubArrays);
console.log(otroArray);