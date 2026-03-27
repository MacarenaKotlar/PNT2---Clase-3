// a)

const numeros = [1, 2, 3, 4, 5, 6];
const pares = numeros.filter((num) => num % 2 == 0);
console.log(pares);

// b)

const estudiantes = [
    {nombre: "Juan", edad: 20, calificacion: 9},
    {nombre: "Ana", edad: 30, calificacion: 10},
    {nombre: "Alex", edad: 18, calificacion: 8}
];
console.log(estudiantes);

const estudiantesNombreEdad = estudiantes.map((estudiante) => ({nombre: estudiante.nombre, edad: estudiante.edad}));
console.log(estudiantesNombreEdad);

// c)

const mayorDe25 = estudiantesNombreEdad.find((estudiante) => estudiante.edad > 25);
console.log(mayorDe25);

// d)

const numerosSuma = [1, 2, 3, 4, 5];
const suma = numerosSuma.reduce((acumulador, valorActual) => acumulador + valorActual, 0);
console.log(suma);