// promesas 
// una promesa puede tener 3 estados:
// pendiente: la operacion aun no se ha completado
// cumplida:la operacion se completo con exito
//rechazada: la operacion fallo.

// crear una nueva promesa.
let mipromesa = new Promise(function(resolve, reject) {
  setTimeout(function(){
    let error =false; // simula si hubo un error o no.
    if(!error){
      resolve("¡ la operacion fue exitosa!"); // la promesa fue exitosa
    } else {
      reject("hubo error en la operacion."); // la promesa se rechaza.
    }
  }, 3000);
});

// uso de la promesa con "then" y "catch"
mipromesa
.then(function(mensaje) {
  console.log(mensaje);
})
.catch(function(error){
  console.error(error);
});
