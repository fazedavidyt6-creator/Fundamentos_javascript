// Funcion "avanzarFila" que simula el avance de una fila de espera
function avanzarFila(callback0){

//" setTimeout" simula un retraso de 3 segundos antes de ejecutar la funcion de callback.
setTimeout(function() {
  console.log("tu turno ha llegado"); //imprime el mensaje al usuario.
  callback0(); // se ejecuta la funcion de callback proporcionada despues del retraso.
}, 3000); // tiempo de espera de 3 segundos (3000 milisegundos)
}

// funcion "llamada"

function llamada (){
  console.log("reclama tu pedido");
}

console.log("toma tu turno");

avanzarFila(llamada); // llama a la funcion "avanzarFila" pasando "llamada" como callback.

console.log("compraste un cafe"); // imprime un mensaje indicando que se ha comprado un cafe.