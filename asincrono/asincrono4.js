async function obtenerContenido() {
  console.log("iniciando la obtencion de contenido...");

  let datosgasolina = null;
  try {
    const res = await fetch ("https://api.datos.gob.mx/v1/precio.gasolina.publico");
    if (!res.ok) {
      throw new Error(`error en la solicitud: ${res.status}`);
    }
    datosGasolina = await res.json();
  } catch (error) {
    console.warn("Gasolina no disponible:", error.message);
  }

  console.log("codigo intermedio");
  
  let datosDollar = null;
  try{
    const res = await fetch("https://open.er-api.com/v6/lastet/USD");
    if (!res.ok) throw new Error(`HTTP: $ {res.status}`);
    datosDollar = await res.json();
  } catch (error) {
    console.warn("Dolar no disponible:", error.massage);
  }

  console.log("codigo Final");
  console.log("Datos de gasolina", datosGasolina);
  console.log("Datos del dolar", datosDollar);
}

obtenerContenido();
console.log("codigo Final del script");
