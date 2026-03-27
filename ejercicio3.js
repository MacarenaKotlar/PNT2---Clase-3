// a)

const libro = {titulo: "Un libro", autor: "Juan Perez", anio: 2000};

console.log(libro.titulo);
console.log(libro.autor);
console.log(libro.anio);

// b)

const persona = {nombre: "Juan", apellido: "Perez", edad: 20};
console.log(persona);

persona.hobby = "Dibujar";
persona.edad++;
console.log(persona);

// c)

const calculadora = {
    sumar: (a, b) => a + b,
    restar: (a, b) => a - b,
    multiplicar: (a, b) => a * b,
    dividir: (a, b) => a / b,
}

const suma = calculadora.sumar(1, 2);
const resta = calculadora.restar(10, 3);
const multiplicacion = calculadora.multiplicar(5, 3);
const division = calculadora.dividir(30, 3);

console.log(suma);
console.log(resta);
console.log(multiplicacion);
console.log(division);

// d)

const objeto = {nombre: "Objeto", color: "naranja", dato: "Es un objeto"};
let nombre = objeto.nombre;
console.log(nombre);