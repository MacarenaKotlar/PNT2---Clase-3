// a)

const saludar = (nombre) => {
    return "Hola, " + nombre + "!";
}

console.log(saludar("Juan"));

// b)

const cuadrado = (num) =>{
    return num*num;
}

console.log(cuadrado(5));


// c)

const mayor = (num1, num2) =>{
    let numMayor;
    if(num1 > num2){
        numMayor = num1;
    }
    else{
        numMayor = num2;
    }

    return numMayor;
}

console.log(mayor(1, 10));

// d)

const arrayCuadrados = (numeros) => numeros.map((num) => num*num);

let numeros = [1, 2, 3, 4, 5];
console.log(numeros);

let cuadrados = arrayCuadrados(numeros);
console.log(cuadrados);