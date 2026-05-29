function validarNombre() {
  var nombre = document.getElementById("nombre").value;
  var errorNombre = document.getElementById("errorNombre");
  
  errorNombre.innerHTML = "";

  if (nombre.length < 3) {
    errorNombre.innerHTML = "El nombre debe tener mínimo 3 caracteres.";
    return false;
  }

  var i = 0;
  while (i < nombre.length) {
    var caracter = nombre.charAt(i);
    
    // por conveniencia convierto en minúscula
    var carMin = caracter.toLowerCase();

    // Verifico que no sea una caracter raro o especial
    if (!(carMin >= "a" && carMin <= "z") && 
        caracter !== " " && 
        carMin !== "ñ" && 
        carMin !== "á" && 
        carMin !== "é" && 
        carMin !== "í" && 
        carMin !== "ó" && 
        carMin !== "ú") {
      
      errorNombre.innerHTML = "El nombre solo puede contener letras y espacios.";
      return false;
    }
    
    i = i + 1;
  }

  return true;
}

function validarDni() {
  var dni = document.getElementById("dni").value;
  var errorDni = document.getElementById("errorDni");
  
  errorDni.innerHTML = "";

  if (dni.length !== 8) {
    errorDni.innerHTML = "El DNI debe tener exactamente 8 dígitos.";
    return false;
  }

  if (isNaN(dni)) {
    errorDni.innerHTML = "El DNI debe contener solo números. >:(";
    return false;
  }

  return true;
}

function validarFechaNacimiento() {
  var fechaCampo = document.getElementById("fechaNacimiento").value;
  var errorFecha = document.getElementById("errorFecha");
  
  errorFecha.innerHTML = "";

  if (fechaCampo === "") {
    errorFecha.innerHTML = "Debe ingresar una fecha de nacimiento.";
    return false;
  }

  //creo el obj date para tener la fecha de hoy
  var fechaNac = new Date(fechaCampo);
  var fechaActual = new Date();

  // Restamos directamente los años de forma simple
  var edad = fechaActual.getFullYear() - fechaNac.getFullYear();

  if (edad < 18) {
    errorFecha.innerHTML = "El alumno debe ser mayor de 18 años.";
    return false;
  }

  return true;
}

function enviarFormulario() {
  document.getElementById("mensajeExito").innerHTML = "";
  // ésto es para que se bloquée en caso de que se envié de nuevo los datos, por si están mal
  document.getElementById("btnPreguntas").disabled = true;

  var nombreValido = validarNombre();
  var dniValido = validarDni();
  var fechaValida = validarFechaNacimiento();

  if (nombreValido === true && dniValido === true && fechaValida === true) {
    document.getElementById("mensajeExito").innerHTML = "Formulario enviado con éxito.";
    // aquí habilito el botón
    document.getElementById("btnPreguntas").disabled = false;
  }
}

function lanzarPreguntas() {
  var bloqueRespuestas = document.getElementById("bloqueRespuestas");
  bloqueRespuestas.innerHTML = "";
  bloqueRespuestas.style.display = "none";

  var p1 = prompt("¿Cuál es tu nacionalidad?");
  var r1 = "";
  if (p1 === null || p1 === "") {
    r1 = "No respondió esta pregunta.";
  } else {
    r1 = p1;
  }

  var p2 = prompt("¿Cuál es tu nivel de conocimiento en programación? (Básico / Intermedio / Avanzado)");
  var r2 = "";
  if (p2 === null || p2 === "") {
    r2 = "No respondió esta pregunta.";
  } else {
    r2 = p2;
  }

  var p3 = prompt("¿Por qué elegiste esta carrera?");
  var r3 = "";
  if (p3 === null || p3 === "") {
    r3 = "No respondió esta pregunta.";
  } else {
    r3 = p3;
  }

  var htmlRespuestas = "";
  htmlRespuestas = htmlRespuestas + "<div class='linea-respuesta'><b>Pregunta 1:</b> " + r1 + "</div>";
  htmlRespuestas = htmlRespuestas + "<div class='linea-respuesta'><b>Pregunta 2:</b> " + r2 + "</div>";
  htmlRespuestas = htmlRespuestas + "<div class='linea-respuesta'><b>Pregunta 3:</b> " + r3 + "</div>";

  bloqueRespuestas.innerHTML = htmlRespuestas;
  bloqueRespuestas.style.display = "block";
}