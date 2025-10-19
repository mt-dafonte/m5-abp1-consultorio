# Módulo 5 - Programación Avanzada en Javascript

María Teresa de la Fuente - 2025

## Actividad M5-ABP1 - Orientación a Objetos en Javascript

### Ruta de repositorio:

https://github.com/mt-dafonte/m5-abp1-consultorio


---


## Descripción

Aplicación web desarrollada en **JavaScript (ES5)** que permite almacenar, modificar y buscar los datos de pacientes de un consultorio médico. La aplicación utiliza **funciones constructoras, métodos prototype, getters y setters** para proteger la información y facilitar su gestión.

La aplicación permite:

- Registrar nuevos pacientes mediante un formulario.  
- Guardar pacientes en un **array global** protegido mediante getters y setters.  
- Mostrar todos los pacientes registrados en un modal.  
- Buscar pacientes por **nombre, apellido, edad, RUT o diagnóstico**.  
- Mostrar los resultados de la búsqueda en un modal.  
- Registrar pacientes de manera segura y evitar modificaciones directas de los datos.  

---

## Tecnologías

- HTML5  
- CSS3  
- JavaScript (ES5)  
- Bootstrap 5  

---

## Estructura del Proyecto
```
/consultorio-medico
│
├─ index.html
├─ README.md
├─ /assets
│ ├─ /css
│ │ └─ style.css
│ ├─ /js
│ │ └─ script.js
│ └─ /img
│ └─ doctora-estetoscopio.jpg
```
---

## Características

### Requerimientos del Proyecto

- Código escrito en **JavaScript ES5**.  
- Métodos mediante `prototype` para buscar datos y mostrar información.  
- Uso de **función constructora** para crear objetos Paciente.  
- Implementación de **getters y setters** para proteger los datos.  
- Instanciación de objetos mediante `new`. 

1. **Función Constructora `Paciente`**
   - Permite crear objetos Paciente con las propiedades:
     - `nombre`
     - `apellido`
     - `edad`
     - `rut`
     - `diagnostico`
   - Incluye **getters y setters** para proteger la información.

2. **Prototype Methods**
   - `toString()`: Retorna todos los datos del paciente como string.  
   - `coincideNombre(nombre)`: Verifica coincidencias con el nombre.  
   - `coincideApellido(apellido)`: Verifica coincidencias con el apellido.  
   - `coincideEdad(edad)`: Verifica coincidencias con la edad.  
   - `coincideRut(rut)`: Verifica coincidencias con el RUT.  
   - `coincideDiagnostico(diagnostico)`: Verifica coincidencias con el diagnóstico.  

3. **Funcionalidades**
   - Guardar pacientes nuevos desde un formulario.  
   - Mostrar todos los pacientes en un modal.  
   - Buscar pacientes filtrando por cualquier propiedad (nombre, apellido, edad, RUT, diagnóstico).  
   - Validaciones de campos vacíos.  
   - Modal seguro de Bootstrap que elimina cualquier backdrop residual.  

---

## Uso

1. Abrir el archivo `index.html` en un navegador moderno.  
2. Completar el formulario con los datos del paciente y hacer clic en **Guardar**.  
3. Para ver todos los pacientes registrados, hacer clic en **Ver todos** en el modal.  
4. Para buscar pacientes, completar alguno de los campos del formulario y hacer clic en **Buscar**.  

> Todos los resultados y pacientes se muestran en la **consola del navegador** y en un **modal interactivo**.  

