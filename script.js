// 1. Crear la clase Persona, con propiedades nombre, edad y género, y el método obtDetalles(), que muestra por pantalla las propiedades de la persona.

class Persona {
    constructor (nombre, edad, genero) {
        this.nombre = nombre;
        this.edad = edad;
        this.genero = genero;
    }

obtDetalles () {
    console.log(`Nombre: ${this.nombre}`);
    console.log(`Edad: ${this.edad}`);
    console.log(`Género: ${this.genero}`);
};

}

// 2. Crear la clase Estudiante, que hereda de Persona, e incluye las propiedades curso y grupo y el método registrar(), que muestre por pantalla el resultado.

class Estudiante extends Persona {
    constructor (nombre, edad, genero, curso, grupo) {
        super(nombre, edad, genero);
        this.curso = curso;
        this.grupo = grupo;
    }

    registrar() {
        console.log (`Estudiante ${this.nombre} registrado`);
        console.log (`Curso: ${this.curso}`);
        console.log (`Grupo: ${this.grupo}`);
    }
}

// 3. Crear la clase Profesor, que hereda de Persona, e incluye las propiedades asignatura y nivel y el método asignar(), que muestre por pantalla el resultado.

class Profesor extends Persona {
    constructor (nombre, edad, genero, asignatura, nivel) {
        super (nombre, edad, genero);
        this.asignatura = asignatura;
        this.nivel = nivel;
    }

    asignar() {
        console.log(`Profesor ${this.nombre} asignado`);
        console.log(`Asignatura: ${this.asignatura}`);
        console.log(`Nivel: ${this.nivel}`);
    }
}
// 4. Crear los objetos y casos de prueba necesarios para comprobar el correcto funcionamiento de la jerarquía de clases.

const persona1 = new Persona ("María García", 35, "Femenino");
const estudiante1 = new Estudiante ("Carlos López", 20, "Masculino", "Programación", "A");
const profesor1 = new Profesor ("Ana Martínez", 45, "Femenino", "Matemáticas", "Avanzado");

persona1.obtDetalles();
estudiante1.obtDetalles();
estudiante1.registrar();
profesor1.obtDetalles();
profesor1.asignar();