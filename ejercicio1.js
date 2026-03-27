// a)

let edad = 10;
const nombre = "Juan";

edad = 11;
nombre = "Pedro";

/*
A la variable 'edad' se le pueden reasignar valores, ya que se la declaró con 'let'
Al intentar cambiar el valor de la variable 'nombre', en cambio, se lanza un error indicando que se está intentando reasignar el valor de una variable constante: TypeError: Assignment to constant variable
*/

// b)

let i = 0;

while(i < 10){
    i++;
}

const j = 0;

while(j < 10){
    j++;
}

/*
Ocurre el mismo error: TypeError: Assignment to constant variable
*/

// c)

const persona = {nombre: "Juan", apellido: "Perez", edad: 20};

persona.nombre = "Pedro";

/*
El código se ejecuta sin errores, ya que no se está reasignando el valor de la constante 'persona'
sinó que se modifican sus atributos
*/

// d)

function variables(){
    var variableVar = "Variable var";
    let variableLet = "Variable let";
    const variableConst = "Variable const";

    console.log(variableVar);
    console.log(variableLet);
    console.log(variableConst);
}

variables();

console.log(variableVar);
console.log(variableLet);
console.log(variableConst);

/*
Lanza un error: ReferenceError: variableVar is not defined (el mismo para las demás variables)
Indica que la variable no está definida, ya que se la está referenciando fuera del bloque en el que fue declarada,
por lo que estas variables solo existen dentro de la función 'variables'
*/