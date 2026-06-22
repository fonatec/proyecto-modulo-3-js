/*
  Proyecto Módulo 3 - Fundamentos de programación en JavaScript
  Aplicación de consola: Sistema de cálculo de notas

  Autor: Fabián Oñate

  Descripción general:
  Esta aplicación permite registrar estudiantes, ingresar tres notas,
  calcular promedios y determinar si cada estudiante aprueba o reprueba.

  El programa se ejecuta en la consola del navegador y usa:
  - prompt() para solicitar datos.
  - alert() para mostrar mensajes al usuario.
  - console.log() para mostrar información en consola.
  - funciones para organizar el código.
  - condicionales para tomar decisiones.
  - ciclos para repetir procesos.
  - arreglos para almacenar estudiantes.
  - objetos para guardar los datos de cada estudiante.
*/

// Arreglo principal donde se almacenarán todos los estudiantes registrados.
const estudiantes = [];

// Constantes utilizadas en el programa.
// Se usan para evitar escribir números repetidos dentro del código.
const NOTA_MINIMA = 1.0;
const NOTA_MAXIMA = 7.0;
const NOTA_APROBACION = 4.0;

/*
  Función: mostrarBienvenida
  Objetivo:
  Mostrar un mensaje inicial al usuario cuando se inicia la aplicación.
*/
function mostrarBienvenida() {
  alert("Bienvenido al Sistema de Cálculo de Notas");

  console.log("===== Sistema de Cálculo de Notas =====");
  console.log("Aplicación iniciada correctamente.");
  console.log("Usa el menú emergente para interactuar con el programa.");
}

/*
  Función: pedirTexto
  Parámetro:
  - mensaje: texto que se mostrará dentro del prompt.

  Objetivo:
  Solicitar un texto al usuario y validar que no quede vacío.

  Retorna:
  - El texto ingresado por el usuario.
*/
function pedirTexto(mensaje) {
  let texto = "";

  // El ciclo while se repite mientras el usuario no ingrese un texto válido.
  while (texto.trim() === "") {
    texto = prompt(mensaje);

    if (texto === null) {
      alert("Debes ingresar un dato para continuar.");
      texto = "";
    } else if (texto.trim() === "") {
      alert("El campo no puede quedar vacío.");
    }
  }

  return texto.trim();
}

/*
  Función: pedirNumero
  Parámetros:
  - mensaje: texto que se mostrará en el prompt.
  - minimo: valor mínimo permitido.
  - maximo: valor máximo permitido.

  Objetivo:
  Solicitar un número al usuario y validar que esté dentro del rango permitido.

  Retorna:
  - Un número válido ingresado por el usuario.
*/
function pedirNumero(mensaje, minimo, maximo) {
  let numero;
  let esValido = false;

  // Se repite hasta que el usuario ingrese un número válido.
  while (!esValido) {
    numero = Number(prompt(mensaje));

    if (isNaN(numero)) {
      alert("Debes ingresar un número válido.");
    } else if (numero < minimo || numero > maximo) {
      alert(`La nota debe estar entre ${minimo} y ${maximo}.`);
    } else {
      esValido = true;
    }
  }

  return numero;
}

/*
  Función: calcularPromedio
  Parámetro:
  - notas: arreglo con las notas del estudiante.

  Objetivo:
  Recorrer el arreglo de notas, sumarlas y calcular el promedio simple.

  Retorna:
  - El promedio simple de las notas.
*/
function calcularPromedio(notas) {
  let suma = 0;

  // Ciclo for que recorre todas las notas del arreglo.
  for (let i = 0; i < notas.length; i++) {
    suma += notas[i];
  }

  return suma / notas.length;
}

/*
  Función: calcularPromedioPonderado
  Parámetros:
  - nota1
  - nota2
  - nota3

  Objetivo:
  Calcular un promedio ponderado usando distintos porcentajes.

  Ponderaciones:
  - Nota 1: 30%
  - Nota 2: 30%
  - Nota 3: 40%

  Retorna:
  - El promedio ponderado.
*/
function calcularPromedioPonderado(nota1, nota2, nota3) {
  const ponderacion1 = 0.30;
  const ponderacion2 = 0.30;
  const ponderacion3 = 0.40;

  return (nota1 * ponderacion1) + (nota2 * ponderacion2) + (nota3 * ponderacion3);
}

/*
  Función: calcularNotaNecesaria
  Parámetros:
  - nota1
  - nota2

  Objetivo:
  Calcular qué nota necesita el estudiante en la tercera evaluación
  para alcanzar el promedio mínimo de aprobación.

  Retorna:
  - La nota necesaria en la tercera evaluación.
*/
function calcularNotaNecesaria(nota1, nota2) {
  const ponderacion1 = 0.30;
  const ponderacion2 = 0.30;
  const ponderacion3 = 0.40;

  const puntosActuales = (nota1 * ponderacion1) + (nota2 * ponderacion2);
  const notaNecesaria = (NOTA_APROBACION - puntosActuales) / ponderacion3;

  return notaNecesaria;
}

/*
  Función: determinarEstado
  Parámetro:
  - promedio: promedio ponderado del estudiante.

  Objetivo:
  Determinar si el estudiante aprueba o reprueba.

  Retorna:
  - "Aprobado" si el promedio es mayor o igual a 4.0.
  - "Reprobado" si el promedio es menor a 4.0.
*/
function determinarEstado(promedio) {
  if (promedio >= NOTA_APROBACION) {
    return "Aprobado";
  } else {
    return "Reprobado";
  }
}

/*
  Función: registrarEstudiante

  Objetivo:
  Solicitar nombre y notas del estudiante, calcular sus promedios,
  determinar su estado y guardar toda la información en el arreglo estudiantes.
*/
function registrarEstudiante() {
  const nombre = pedirTexto("Ingresa el nombre del estudiante:");

  const nota1 = pedirNumero("Ingresa la primera nota:", NOTA_MINIMA, NOTA_MAXIMA);
  const nota2 = pedirNumero("Ingresa la segunda nota:", NOTA_MINIMA, NOTA_MAXIMA);
  const nota3 = pedirNumero("Ingresa la tercera nota:", NOTA_MINIMA, NOTA_MAXIMA);

  // Se crea un arreglo con las notas ingresadas.
  const notas = [nota1, nota2, nota3];

  // Se llaman funciones para calcular los promedios.
  const promedioSimple = calcularPromedio(notas);
  const promedioPonderado = calcularPromedioPonderado(nota1, nota2, nota3);

  // Se determina si el estudiante aprueba o reprueba.
  const estado = determinarEstado(promedioPonderado);

  /*
    Se crea un objeto estudiante.
    Este objeto agrupa toda la información relacionada con un estudiante.
  */
  const estudiante = {
    nombre: nombre,
    notas: notas,
    promedioSimple: promedioSimple,
    promedioPonderado: promedioPonderado,
    estado: estado
  };

  // Se agrega el objeto estudiante al arreglo estudiantes.
  estudiantes.push(estudiante);

  alert(
    `Estudiante registrado correctamente:
Nombre: ${nombre}
Promedio ponderado: ${promedioPonderado.toFixed(1)}
Estado: ${estado}`
  );

  console.log("Estudiante registrado:");
  console.log(estudiante);
}

/*
  Función: mostrarEstudiantes

  Objetivo:
  Mostrar en consola todos los estudiantes registrados.
*/
function mostrarEstudiantes() {
  console.log("===== Lista de estudiantes registrados =====");

  if (estudiantes.length === 0) {
    alert("No hay estudiantes registrados.");
    console.log("No hay estudiantes registrados.");
    return;
  }

  /*
    forEach recorre cada estudiante del arreglo.
    Por cada estudiante, muestra sus datos en consola.
  */
  estudiantes.forEach(function(estudiante, indice) {
    console.log(`${indice + 1}. ${estudiante.nombre}`);
    console.log(`Notas: ${estudiante.notas.join(", ")}`);
    console.log(`Promedio simple: ${estudiante.promedioSimple.toFixed(1)}`);
    console.log(`Promedio ponderado: ${estudiante.promedioPonderado.toFixed(1)}`);
    console.log(`Estado: ${estudiante.estado}`);
    console.log("-----------------------------");
  });

  alert("La lista de estudiantes fue mostrada en la consola.");
}

/*
  Función: mostrarAprobadosYReprobados

  Objetivo:
  Separar los estudiantes aprobados y reprobados usando filter().
*/
function mostrarAprobadosYReprobados() {
  /*
    filter crea un nuevo arreglo solo con los estudiantes
    que cumplen una condición.
  */
  const aprobados = estudiantes.filter(function(estudiante) {
    return estudiante.estado === "Aprobado";
  });

  const reprobados = estudiantes.filter(function(estudiante) {
    return estudiante.estado === "Reprobado";
  });

  console.log("===== Estudiantes aprobados =====");

  if (aprobados.length === 0) {
    console.log("No hay estudiantes aprobados.");
  } else {
    aprobados.forEach(function(estudiante) {
      console.log(`${estudiante.nombre} - Promedio: ${estudiante.promedioPonderado.toFixed(1)}`);
    });
  }

  console.log("===== Estudiantes reprobados =====");

  if (reprobados.length === 0) {
    console.log("No hay estudiantes reprobados.");
  } else {
    reprobados.forEach(function(estudiante) {
      console.log(`${estudiante.nombre} - Promedio: ${estudiante.promedioPonderado.toFixed(1)}`);
    });
  }

  alert(`Aprobados: ${aprobados.length}
Reprobados: ${reprobados.length}`);
}

/*
  Función: consultarNotaNecesaria

  Objetivo:
  Calcular qué nota necesita un estudiante en la tercera evaluación
  para aprobar con promedio mínimo 4.0.
*/
function consultarNotaNecesaria() {
  const nota1 = pedirNumero("Ingresa la primera nota:", NOTA_MINIMA, NOTA_MAXIMA);
  const nota2 = pedirNumero("Ingresa la segunda nota:", NOTA_MINIMA, NOTA_MAXIMA);

  const notaNecesaria = calcularNotaNecesaria(nota1, nota2);

  console.log("===== Cálculo de nota necesaria =====");
  console.log(`Primera nota: ${nota1}`);
  console.log(`Segunda nota: ${nota2}`);
  console.log(`Nota necesaria en la tercera evaluación: ${notaNecesaria.toFixed(1)}`);

  if (notaNecesaria <= NOTA_MINIMA) {
    alert("Con la nota mínima ya podrías aprobar.");
  } else if (notaNecesaria > NOTA_MAXIMA) {
    alert(`Necesitarías un ${notaNecesaria.toFixed(1)}, por lo tanto no es posible aprobar solo con la tercera nota.`);
  } else {
    alert(`Necesitas un ${notaNecesaria.toFixed(1)} en la tercera evaluación para aprobar.`);
  }
}

/*
  Función: mostrarMenu

  Objetivo:
  Mostrar el menú principal de opciones mediante prompt.

  Retorna:
  - La opción ingresada por el usuario.
*/
function mostrarMenu() {
  return prompt(
    "Elige una opción:\n" +
    "1. Registrar estudiante\n" +
    "2. Mostrar estudiantes\n" +
    "3. Mostrar aprobados y reprobados\n" +
    "4. Calcular nota necesaria para aprobar\n" +
    "5. Salir"
  );
}

/*
  Función: iniciarAplicacion

  Objetivo:
  Controlar el flujo principal del programa.

  Aquí se usa:
  - while para mantener activo el menú.
  - switch para ejecutar una función según la opción elegida.
*/
function iniciarAplicacion() {
  mostrarBienvenida();

  let continuar = true;

  while (continuar) {
    const opcion = mostrarMenu();

    switch (opcion) {
      case "1":
        registrarEstudiante();
        break;

      case "2":
        mostrarEstudiantes();
        break;

      case "3":
        mostrarAprobadosYReprobados();
        break;

      case "4":
        consultarNotaNecesaria();
        break;

      case "5":
        continuar = false;
        alert("Gracias por usar la aplicación.");
        console.log("Aplicación finalizada.");
        break;

      default:
        alert("Opción inválida. Intenta nuevamente.");
        break;
    }
  }
}

// Esta línea inicia la ejecución de toda la aplicación.
iniciarAplicacion();