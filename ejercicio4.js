// a)

let nombre = "Juan";
let edad = 20;
let profesion = "autor";

let cadena = `Nombre: ${nombre} - Edad: ${edad} - Profesión: ${profesion}`;
console.log(cadena);

// b)

const calcularTotal = (precio, cantidad) => {
    return `El total es: [$ ${precio * cantidad}]`;
}

let total = calcularTotal(100, 3);
console.log(total);

// c)

const mensajeError = (nombre, desc) => {
    return `${nombre}: ${desc}`;
}

let num1 = 10;
let num2 = 0;

if(num2 == 0){
    let error = mensajeError("Error en el cálculo", "No se puede dividir por 0");
    console.log(error);
}
else{
    console.log(num1/num2);
}