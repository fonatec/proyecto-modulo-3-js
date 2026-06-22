# Proyecto Módulo 3 - Aplicación de Consola

## Nombre del proyecto

Sistema de Cálculo de Notas

## Autor

Fabián Oñate

## Descripción

Esta aplicación fue desarrollada en JavaScript y se ejecuta desde el navegador. Permite registrar estudiantes, ingresar sus notas, calcular promedios y determinar si aprobaron o reprobaron.

El programa utiliza prompt para recibir datos del usuario, alert para mostrar mensajes y console.log para mostrar información en la consola del navegador.

## Objetivo

Aplicar fundamentos de programación en JavaScript mediante el uso de variables, funciones, condicionales, ciclos, arreglos y objetos.

## Funcionalidades

- Registrar estudiantes con tres notas.
- Calcular promedio simple.
- Calcular promedio ponderado.
- Determinar si el estudiante está aprobado o reprobado.
- Mostrar una lista de estudiantes registrados.
- Mostrar estudiantes aprobados y reprobados.
- Calcular la nota necesaria para aprobar.

## Conceptos utilizados

- Variables con let y const.
- Funciones reutilizables.
- Condicionales if, else if y else.
- Estructura switch.
- Ciclo while.
- Ciclo for.
- Arreglos.
- Objetos.
- Métodos de arreglos como push, forEach y filter.
- Validación de datos ingresados por el usuario.
- Uso de prompt, alert y console.log.

## Cómo ejecutar el proyecto

1. Abrir la carpeta del proyecto en Visual Studio Code.
2. Abrir el archivo index.html en el navegador.
3. Abrir la consola del navegador.
4. Seguir las instrucciones que aparecen mediante prompt y alert.

## Archivos del proyecto

- index.html: archivo principal que carga la aplicación.
- app.js: archivo que contiene la lógica del programa.
- README.md: documentación del proyecto.

## Explicación breve del código

El proyecto utiliza un arreglo llamado estudiantes para almacenar la información ingresada por el usuario.

Cada estudiante se guarda como un objeto con las siguientes propiedades:

- nombre
- notas
- promedioSimple
- promedioPonderado
- estado

La función registrarEstudiante permite ingresar los datos mediante prompt. Luego calcula los promedios y determina si el estudiante aprueba o reprueba.

La función mostrarEstudiantes recorre el arreglo estudiantes usando forEach y muestra la información en la consola.

La función mostrarAprobadosYReprobados utiliza filter para separar estudiantes aprobados y reprobados.

La función consultarNotaNecesaria calcula qué nota necesita el estudiante en la tercera evaluación para alcanzar el promedio mínimo de aprobación.

## Validaciones

El programa valida que el usuario no deje campos vacíos y que las notas ingresadas estén dentro del rango de 1.0 a 7.0.

## Conclusión

Este proyecto permite aplicar los conceptos fundamentales de JavaScript en una aplicación práctica de consola. Se utilizaron funciones, estructuras condicionales, ciclos, arreglos y objetos para organizar el código de manera clara y reutilizable.