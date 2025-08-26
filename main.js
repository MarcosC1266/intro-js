console.log("Funcionando")

// callbacks: Un callback es una funcion que ejectua a otra funcion
function Operacion(a, b, operacion) {
  const resultado = operacion(a, b)
  console.log(resultado)
}

// Funcion anonima () => {}
const multiplicar = (a, b) => a * b

Operacion(1, 2, (a, b) => a + b);
Operacion(4, 5, multiplicar)




// Algunos metodos de manipulacion de Arrays

const nombres = ["Maria", "Juan", "Felipe", "Pedro", "Santiago"]
const heroes = [
  {
    nombre: 'Iroman',
    poder: "Dinero"
  },
  {
    nombre: 'Spiderman',
    poder: "Trepar"
  },
  {
    nombre: 'Hulk',
    poder: "Fuerza"
  },
]

const numeros = [3, 56, 7, 4, 23, 31]

// Formas clasicas y no recomendadas de recorrer un Array For y For of
for (let i = 0; i < nombres.length; i++) {
  // console.log(nombres[i])
}

for (nombre of nombres) {
  // console.log(nombre)
}


// ForEach, recorre cada elemento del array, recibe un callback con los siguientes parametros:
// value, el valor del elemento actual
// index, el indice del valor actual
// array, el arreglo que contiene todos los elementos
// estos parametros siguen el mismo orden de value, index, array y son constantes casi todos los array methods
nombres.forEach((nombre, indice, arreglo) => {
  // console.log(`Mi nombre es: ${nombre}, y mi posicion: ${indice}`)
  if (indice === arreglo.length - 1) {
    // console.log(`Soy el ultimo`)
  }
})

// Map, recorre cada elemento del array y devuleve un nuevo nuevo array, dependiendo el return que se haya indicado
const nombresMayuscula = nombres.map((valor) => {
  return valor.toUpperCase()
})

// Filter, devuelve un nuevo array con los elementos que cumplen la condicion
const nombresConE = nombres.filter((valor) => !valor.includes('e'))

// Find, devuelve el primer elemento que cumple la condicion, si no encuentra ninguno devuelve undefined
const nombreConF = nombres.find((valor) => valor.includes('J'))

// FindIndex, devuelve el indice del primer elemento que cumpla con la condicion, si no encuentra ningun elemento devuelve -1
const indiceConJ = nombres.findIndex((valor) => valor.includes('S'))

// Sort, muta el array original y lo organiza dependiendo si la suma de los valores es negativa, positiva o igual
numeros.sort((a, b) => a - b)

// Los array con objetos tambien se les aplica los mismo conceptos
heroes.forEach(heroe => {
  const { nombre, poder } = heroe
  console.log(`Soy ${nombre} y mi poder es ${poder}`)
})

// console.log(nombresConE)
// console.log(nombreConF)
// console.log(indiceConJ)
// console.log(numeros)

// # JavaScript Desestructuracion

const superHero = {
  nombreReal: "Bruce Banner",
  alias: "Hulk",
  poder: "Fuerza",
  edad: 35,
}

const [, , , nombre1] = nombres

const nombresCopia = [...nombres]

const [primerNombre, ...otrosNombres] = nombres

// const { nombreReal, poder, edad, alias } = superHero

const { nombreReal, poder, ...otrasCaracteristicas } = superHero


console.log(nombreReal, poder, otrasCaracteristicas)

// console.log(primerNombre)
// console.table(otrosNombres)


