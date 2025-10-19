//Clase constructora de Paciente
function Paciente(nombre, apellido, edad, rut, diagnostico) {
    let _nombre = nombre;
    let _apellido = apellido;
    let _edad = edad;
    let _rut = rut;
    let _diagnostico = diagnostico;

    //Getters (método = get) (los getter retornan) (this para hacer referencia al contexto actual + get + nombre del atributo que quiero darle)
    this.getNombre = function () { return _nombre; }
    this.getApellido = function () { return _apellido; }
    this.getEdad = function () { return _edad; }
    this.getRut = function () { return _rut; }
    this.getDiagnostico = function () { return _diagnostico; }

    //Setters (método = set) (function sí reciben parámetros) (se usa newNombre para no tener conflicto y diferenciar de otras variables)
    this.setNombre = function (newNombre) { _nombre = newNombre; }
    this.setApellido = function (newApellido) { _apellido = newApellido; }
    this.setEdad = function (newEdad) { _edad = newEdad; }
    this.setRut = function (newRut) { _rut = newRut; }
    this.setDiagnostico = function (newDiagnostico) { _diagnostico = newDiagnostico; }
}

let pacientes = []; // Array global para guardar pacientes

//Prototype Paciente --> función que retorna todos los datos como string

Paciente.prototype.toString = function () {
    return `Paciente: ${this.getNombre()} ${this.getApellido()}, Edad: ${this.getEdad()}, RUT: ${this.getRut()}, Diagnóstico: ${this.getDiagnostico()}`;
}

//Prototype búsqueda propiedades pacientes

Paciente.prototype.coincideNombre = function(nombreBuscado) {
    return this.getNombre().toLowerCase().includes(nombreBuscado.toLowerCase());
};

Paciente.prototype.coincideApellido = function(apellidoBuscado) {
    return this.getApellido().toLowerCase().includes(apellidoBuscado.toLowerCase());
};

Paciente.prototype.coincideEdad = function(edadBuscada) {
    return this.getEdad().toLowerCase().includes(edadBuscada.toLowerCase());
};

Paciente.prototype.coincideRut = function(rutBuscado) {
    return this.getRut().toLowerCase().includes(rutBuscado.toLowerCase());
};

Paciente.prototype.coincideDiagnostico = function(diagnosticoBuscado) {
    return this.getDiagnostico().toLowerCase().includes(diagnosticoBuscado.toLowerCase());
};




//Lo del paréntesis son datos que pueden ser capturados del usuario por un formulario, por ejemplo

//Pacientes existentes
let paciente1 = new Paciente("Juan", "Pérez", 30, "12.3456.789-0", "Gripe");
//console.log(paciente1.toString());
//Eliminado (escribe en el DOM) -->document.write(paciente1.toString());

let paciente2 = new Paciente("María", "Ramírez", 57, "9.876.543-2", "Gastritis");
//console.log(paciente2.toString());

let paciente3 = new Paciente("Matías", "Gómez", 6, "23.456.789-K", "Varicela");
//console.log(paciente3.toString());

// Guardar en el array
pacientes.push(paciente1, paciente2, paciente3);

//Mostrar todos los pacientes
pacientes.forEach(p => console.log(p.toString()));


//Función auxiliar para abrir modal seguro y eliminar backdrop
function abrirModalSeguro(modalId) {
    document.querySelectorAll('.modal-backdrop').forEach(el => el.remove());
    const modal = new bootstrap.Modal(document.getElementById(modalId));
    modal.show();
}
 
//Crear paciente nuevo con datos del formulario:

const btnGuardar = document.getElementById("btnGuardar");

btnGuardar.addEventListener("click", function () {
    const nombre = document.getElementById("nombre").value.trim();
    const apellido = document.getElementById("apellido").value.trim();
    const edad = document.getElementById("edad").value.trim();
    const rut = document.getElementById("rut").value.trim();
    const diagnostico = document.getElementById("diagnostico").value.trim();

    //Validar campos vacíos
    if (!nombre || !apellido || !edad || !rut || !diagnostico) {
        alert("⚠️ Debes completar todos los campos antes de guardar.");
        return;
    }

    //Crear nuevo paciente
    const nuevoPaciente = new Paciente(nombre, apellido, edad, rut, diagnostico);

    //Guardar en el array
    pacientes.push(nuevoPaciente);

    //Mostrar en consola
    console.log(`Paciente ${nuevoPaciente.getNombre()} ${nuevoPaciente.getApellido()} agregado con éxito. DATOS: ${nuevoPaciente.toString()}`);

    /*Mostrar en alerta
    alert (
        `✅ Paciente ${nuevoPaciente.getNombre()} ${nuevoPaciente.getApellido()} agregado con éxito.\n
        DATOS\n
        Nombre: ${nuevoPaciente.getNombre()}\n
        Apellido: ${nuevoPaciente.getApellido()}\n
        Edad: ${nuevoPaciente.getEdad()}\n
        RUT: ${nuevoPaciente.getRut()}\n
        Diagnóstico: ${nuevoPaciente.getDiagnostico()}\n`
    );
    */

    //Mostrar en modal
    const mensajeGuardado = document.getElementById("mensajeGuardado");
    mensajeGuardado.innerHTML = `
        <strong>DATOS</strong><br>
        Nombre: ${nuevoPaciente.getNombre()}<br>
        Apellido: ${nuevoPaciente.getApellido()}<br>
        Edad: ${nuevoPaciente.getEdad()}<br>
        RUT: ${nuevoPaciente.getRut()}<br>
        Diagnóstico: ${nuevoPaciente.getDiagnostico()}
        `;

    // Abrir modal de Bootstrap
    abrirModalSeguro('modalGuardado');

    //Mostrar todos los pacientes en consola
    pacientes.forEach((paciente, index) => {
        console.log(
            `Paciente ${index + 1}: ${paciente.toString()}`
        );
    });

    //Limpiar formulario
    document.querySelector("form").reset();
});

const btnVerTodos = document.getElementById("btnVerTodos");

btnVerTodos.addEventListener("click", function () {
    const mensajeGuardado = document.getElementById("mensajeGuardado");

    if (pacientes.length === 0) {
        mensajeGuardado.innerHTML = "<p>No hay pacientes registrados.>/p>";
    } else {

        //Crear lista de pacientes
        let listaPacientes = "<strong>LISTA DE PACIENTES</strong><br><ul>";
        pacientes.forEach((p, index) => {
            listaPacientes += `<li>${index + 1}. ${p.toString()}</li>`;
        });
        listaPacientes += "</ul>";

        mensajeGuardado.innerHTML = listaPacientes;
    }

    // Abrir modal de Bootstrap
    abrirModalSeguro('modalGuardado');

});

//Buscar paciente según datos ingresados en el formulario
const btnBuscar = document.getElementById("btnBuscar");

btnBuscar.addEventListener("click", function () {

    const nombre = document.getElementById("nombre").value.trim().toLowerCase();
    const apellido = document.getElementById("apellido").value.trim().toLowerCase();
    const edad = document.getElementById("edad").value.trim().toLowerCase();
    const rut = document.getElementById("rut").value.trim().toLowerCase();
    const diagnostico = document.getElementById("diagnostico").value.trim().toLowerCase();

    //Validar que haya algún campo con información
    if (!nombre && !apellido && !edad && !rut && !diagnostico) {
        alert("⚠️ Debes ingresar al menos un campo para realizar la búsqueda.");
        return;
    }

    //Filtrar pacientes que coincidan con alguno de los campos ingresados
    const resultados = pacientes.filter(p => {
        return (
            (nombre && p.coincideNombre(nombre)) ||
            (apellido && p.coincideApellido(apellido)) ||
            (edad && p.coincideEdad(edad)) ||
            (rut && p.coincideRut(rut)) ||
            (diagnostico && p.coincideDiagnostico(diagnostico))
        );
    });

    const mensajeGuardado = document.getElementById("mensajeGuardado");

    //Mostrar en modal
    if (resultados.length === 0) {
        mensajeGuardado.innerHTML = "<p>No se encontraron resultados que coincidan con la búsqueda</p>"
    } else {
        let listaResultados = "<strong>RESULTADOS DE LA BÚSQUEDA</strong><br><ul>";
        resultados.forEach((p, index) => {
            listaResultados += `<li>${index + 1}. ${p.toString()}</li>`;
        });

        listaResultados += "</ul>";
        mensajeGuardado.innerHTML = listaResultados;
    }

   // Abrir modal de Bootstrap
    abrirModalSeguro('modalGuardado');

    //Limpiar formulario
    document.querySelector("form").reset();

});
