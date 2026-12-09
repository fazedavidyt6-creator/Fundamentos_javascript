// ejemplo de sincronia
console.log("inicio del codigo sincronico");

for(let f=0; f<0; f++) {
console.log(f);
}
console.log("fin del algritmo sincronico");

// Ejemplo de asincronia
console.log("inicio del codigo asincronico");

setTimeout(function() {
  for (let f=0; f<0; f++) {
    console.log(f);
}
},3000);
console.log("fin del codigo asincronico");