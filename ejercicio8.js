// a)

const persona = {nombre: "Juan", edad: 20};
let {nombre, edad} = persona;

console.log(nombre);
console.log(edad);

// b)

const desestructurar = (objeto) => {
    let {nombre, color, dato} = objeto;
    let propiedades = [nombre, color, dato];
    return propiedades;
}

const objeto = {nombre: "Objeto", color: "naranja", dato: "Es un objeto"};
console.log(objeto);

const propiedades = desestructurar(objeto);
console.log(propiedades);

//c)

const ciudad = ["Una ciudad", "Un país", 100];
let [nombreCiudad, pais, poblacion] = ciudad;

console.log(nombreCiudad);
console.log(pais);
console.log(poblacion);