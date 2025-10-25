// 1️ Clase Persona
class Persona {
  constructor(nombre, edad) {
    this.nombre = nombre;
    this.edad = edad;
  }
  saludar() {
    console.log(`Hola, soy ${this.nombre} y tengo ${this.edad} años.`);
  }
}

// 2️ Clase Auto
class Auto {
  constructor(marca, color) {
    this.marca = marca;
    this.color = color;
  }
  encender() {
    console.log(`El auto ${this.marca} de color ${this.color} está encendido.`);
  }
}

// 3️  Clase Animal
class Animal {
  constructor(tipo, sonido) {
    this.tipo = tipo;
    this.sonido = sonido;
  }
  hacerSonido() {
    console.log(`${this.tipo} hace ${this.sonido}`);
  }
}

// 4️ Clase Computadora
class Computadora {
  constructor(marca, ram) {
    this.marca = marca;
    this.ram = ram;
  }
  mostrarInfo() {
    console.log(`Computadora ${this.marca} con ${this.ram}GB de RAM.`);
  }
}

// 5️ Clase Libro
class Libro {
  constructor(titulo, autor) {
    this.titulo = titulo;
    this.autor = autor;
  }
  leer() {
    console.log(`Leyendo "${this.titulo}" de ${this.autor}.`);
  }
}

// 🔸 Creación de 5 objetos (uno de cada clase)
const persona1 = new Persona("Wilmer", 22);
const auto1 = new Auto("Toyota", "rojo");
const animal1 = new Animal("Perro", "guau guau");
const compu1 = new Computadora("Dell", 16);
const libro1 = new Libro("El Principito", "Antoine de Saint-Exupéry");

// 🔸 Usar sus métodos
persona1.saludar();
auto1.encender();
animal1.hacerSonido();
compu1.mostrarInfo();
libro1.leer();
