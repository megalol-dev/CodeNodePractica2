/* =========================================================
   SECCIÓN: Selección de elementos del DOM
   - Aquí "enganchamos" el formulario y los inputs para poder
     leer sus valores y mostrar errores.
========================================================= */
// Selecciona al formulario por su ID 
const form = document.querySelector("#registroForm");

// Campos del formulario
const inputNombre = document.querySelector("#nombre");
const inputApellido1 = document.querySelector("#apellido1");
const inputApellido2 = document.querySelector("#apellido2");
const inputFechaNacimiento = document.querySelector("#fechaNacimiento");
const inputTelefono = document.querySelector("#telefono");
const inputEmail = document.querySelector("#email");

// Campo mensaje final
const successMsg = document.querySelector("#successMsg");

// Elementos donde pintamos errores (uno por campo)
const errorNombre = document.querySelector("#error-nombre");
const errorApellido1 = document.querySelector("#error-apellido1");
const errorApellido2 = document.querySelector("#error-apellido2");
const errorFechaNacimiento = document.querySelector("#error-fechaNacimiento");
const errorTelefono = document.querySelector("#error-telefono");
const errorEmail = document.querySelector("#error-email");

/* =========================================================
   SECCIÓN: Expresiones regulares (RegEx)
   - nombre/apellidos: letras (incluye acentos) y espacios
   - teléfono: 9 dígitos empezando por 6,7,8 o 9
   - email: patrón común de email (suficiente para práctica)
========================================================= */
const regNombre = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s]{2,40}$/;
const regTelefonoES = /^[6789]\d{8}$/;
const regEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/* =========================================================
   SECCIÓN: Funciones auxiliares para UI (errores/ok)
========================================================= */
function setError(input, errorElement, message) {
    errorElement.textContent = message;
    input.classList.add("input-error");
    input.classList.remove("input-ok");
}

function setOk(input, errorElement) {
    errorElement.textContent = "";
    input.classList.remove("input-error");
    input.classList.add("input-ok");
}

function limpiarMensajeFinal() {
    successMsg.textContent = "";
}

/* =========================================================
   SECCIÓN: Validaciones individuales
   - Cada función valida 1 campo y devuelve true/false.
========================================================= */
function validarNombre() {
    const valor = inputNombre.value.trim();

    if (!valor) {
        setError(inputNombre, errorNombre, "El nombre es obligatorio.");
        return false;
    }

    if (!regNombre.test(valor)) {
        setError(inputNombre, errorNombre, "Nombre inválido: usa solo letras y espacios (2-40).");
        return false;
    }

    setOk(inputNombre, errorNombre);
    return true;
}

function validarApellido1() {
    const valor = inputApellido1.value.trim();

    if (!valor) {
        setError(inputApellido1, errorApellido1, "El primer apellido es obligatorio.");
        return false;
    }

    if (!regNombre.test(valor)) {
        setError(inputApellido1, errorApellido1, "Apellido inválido: usa solo letras y espacios (2-40).");
        return false;
    }

    setOk(inputApellido1, errorApellido1);
    return true;
}

function validarApellido2() {
    const valor = inputApellido2.value.trim();

    if (!valor) {
        setError(inputApellido2, errorApellido2, "El segundo apellido es obligatorio.");
        return false;
    }

    if (!regNombre.test(valor)) {
        setError(inputApellido2, errorApellido2, "Apellido inválido: usa solo letras y espacios (2-40).");
        return false;
    }

    setOk(inputApellido2, errorApellido2);
    return true;
}

/* =========================================================
   SECCIÓN: Validación de fecha de nacimiento
   - Aquí NO usamos RegEx (porque un date ya da formato válido),
     pero sí hacemos una regla de negocio: mayor de 18.
========================================================= */
function validarFechaNacimiento() {
    const valor = inputFechaNacimiento.value; // "YYYY-MM-DD"

    if (!valor) {
        setError(inputFechaNacimiento, errorFechaNacimiento, "La fecha de nacimiento es obligatoria.");
        return false;
    }

    const fechaNac = new Date(valor);
    const hoy = new Date();

    // Calculamos edad aproximada correcta (teniendo en cuenta mes/día)
    let edad = hoy.getFullYear() - fechaNac.getFullYear();
    const m = hoy.getMonth() - fechaNac.getMonth();

    if (m < 0 || (m === 0 && hoy.getDate() < fechaNac.getDate())) {
        edad--;
    }

    if (Number.isNaN(fechaNac.getTime())) {
        setError(inputFechaNacimiento, errorFechaNacimiento, "La fecha no es válida.");
        return false;
    }

    if (fechaNac > hoy) {
        setError(inputFechaNacimiento, errorFechaNacimiento, "La fecha no puede ser futura.");
        return false;
    }

    if (edad < 18) {
        setError(inputFechaNacimiento, errorFechaNacimiento, "Debes tener al menos 18 años.");
        return false;
    }

    setOk(inputFechaNacimiento, errorFechaNacimiento);
    return true;
}

function validarTelefono() {
    const valor = inputTelefono.value.trim();

    if (!valor) {
        setError(inputTelefono, errorTelefono, "El teléfono es obligatorio.");
        return false;
    }

    if (!regTelefonoES.test(valor)) {
        setError(inputTelefono, errorTelefono, "Teléfono inválido. Ejemplo: 612345678");
        return false;
    }

    setOk(inputTelefono, errorTelefono);
    return true;
}

function validarEmail() {
    const valor = inputEmail.value.trim();

    if (!valor) {
        setError(inputEmail, errorEmail, "El email es obligatorio.");
        return false;
    }

    if (!regEmail.test(valor)) {
        setError(inputEmail, errorEmail, "Email inválido. Ejemplo: nombre@dominio.com");
        return false;
    }

    setOk(inputEmail, errorEmail);
    return true;
}

/* =========================================================
   SECCIÓN: Validación completa del formulario
========================================================= */
function validarFormulario() {
    const okNombre = validarNombre();
    const okApe1 = validarApellido1();
    const okApe2 = validarApellido2();
    const okFecha = validarFechaNacimiento();
    const okTlf = validarTelefono();
    const okMail = validarEmail();

    return okNombre && okApe1 && okApe2 && okFecha && okTlf && okMail;
}

/* =========================================================
   SECCIÓN: Eventos
   - Submit: validamos todo y evitamos enviar si hay errores
   - Input/Blur: validamos mientras el usuario escribe (práctica)
========================================================= */
form.addEventListener("submit", (e) => {
    limpiarMensajeFinal();

    const todoOk = validarFormulario();
    if (!todoOk) {
        e.preventDefault();
        successMsg.textContent = "Revisa los campos marcados en rojo.";
        return;
    }

    // Si todo OK, evitamos envío real para practicar (puedes quitar esto luego)
    e.preventDefault();
    successMsg.textContent = "✅ Formulario válido. (Simulación de envío)";
});

form.addEventListener("reset", () => {
    // Quitamos estilos de validación y mensajes
    [inputNombre, inputApellido1, inputApellido2, inputFechaNacimiento, inputTelefono, inputEmail].forEach((inp) => {
        inp.classList.remove("input-error", "input-ok");
    });

    [errorNombre, errorApellido1, errorApellido2, errorFechaNacimiento, errorTelefono, errorEmail].forEach((el) => {
        el.textContent = "";
    });

    limpiarMensajeFinal();
});

/* Validación “en vivo” (cuando sale del campo o escribe) */
inputNombre.addEventListener("blur", validarNombre);
inputApellido1.addEventListener("blur", validarApellido1);
inputApellido2.addEventListener("blur", validarApellido2);
inputFechaNacimiento.addEventListener("blur", validarFechaNacimiento);
inputTelefono.addEventListener("blur", validarTelefono);
inputEmail.addEventListener("blur", validarEmail);

inputNombre.addEventListener("input", validarNombre);
inputApellido1.addEventListener("input", validarApellido1);
inputApellido2.addEventListener("input", validarApellido2);
inputTelefono.addEventListener("input", validarTelefono);
inputEmail.addEventListener("input", validarEmail);