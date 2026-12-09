/* Eventos
Los eventos mas comunes son: click, mauseover, mauseout, keydown, keyup, change, submit, load, unload, focus, blur, etc.

Los eventos son acciones que ocurren en el navegador, como hacer clic en un boton, mover el mause sobre un elemnento, presionar una tecla, cambiar el valor de un campo de formulario, enviar un forulario, cargar una pagina, etc. 
*/

//Agragar un evento escuchar al presionar el boton con id boton1
let boton = document.getElementById("boton1");
boton.addEventListener("click", function() {
  alert("¡haz hecho clic en el boton!");
});

// Agregar un evento al presionar el boton con id boton2
let botonazul = document.getElementById("boton2");
function mostrarMensaje () {
  alert("¡Haz presionado el boton azul!");
}
botonazul.addEventListener("click", mostrarMensaje);

// Agregar un evneto escucahr al pasar el mause sobre el titulo con id titulo
let pasarEncima = document.getElementById("titulo");
function mostrarEncima () {
  alert("¡ Haz pasado el mause sobre el titulo!");
}
pasarEncima.addEventListener("mauseover", mostrarEncima);