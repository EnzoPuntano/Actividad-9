// ==========================================
// script.js - Lógica del Calendario Dinámico
// ==========================================


// ------------------------------------------
// 1. LISTA DE HITOS (eventos del calendario)
// ------------------------------------------
// Cada objeto tiene: dia, mes (en base 0!), y descripcion.
// Recordá: en JS enero=0, febrero=1... noviembre=10, diciembre=11
const listaDeHitos = [
  { dia: 11, mes: 10, descripcion: "Evaluación Integradora Grupo A" },  // noviembre
  { dia: 12, mes: 10, descripcion: "Evaluación Integradora Grupo B" },  // noviembre
  { dia: 18, mes: 10, descripcion: "Recuperatorio Grupo A" },           // noviembre
  { dia: 19, mes: 10, descripcion: "Recuperatorio Grupo B" },           // noviembre
  { dia: 20, mes: 8,  descripcion: "Entrega Carrito de Compras" },      // septiembre
  { dia: 20, mes: 4,  descripcion: "Entrega Actividad 9 - Calendario" } // mayo (mes actual para probar)
];


// ------------------------------------------
// 2. NOMBRES DE LOS MESES (para mostrar en la cabecera)
// ------------------------------------------
const nombresMeses = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];


// ------------------------------------------
// 3. FUNCIÓN: ¿Es año bisiesto?
// ------------------------------------------
// Regla completa del estándar industrial:
//   - Divisible por 4 → bisiesto
//   - PERO si es divisible por 100 → NO es bisiesto
//   - EXCEPTO si también es divisible por 400 → SÍ es bisiesto
// Ejemplos: 2000 = bisiesto ✓ | 1900 = NO bisiesto ✗ | 2024 = bisiesto ✓
const esBisiesto = (anio) =>
  (anio % 4 === 0 && anio % 100 !== 0) || (anio % 400 === 0);


// ------------------------------------------
// 4. VARIABLE DE ESTADO: ¿qué mes/año se está mostrando?
// ------------------------------------------
// Empezamos con el mes actual del sistema del usuario.
const fechaActual = new Date();
let mesActual = fechaActual.getMonth();   // 0 a 11
let anioActual = fechaActual.getFullYear();


// ------------------------------------------
// 5. FUNCIÓN PRINCIPAL: generarCalendario(mes, anio)
// ------------------------------------------
function generarCalendario(mes, anio) {

  // Agarramos los elementos del HTML que vamos a modificar
  const contenedor = document.querySelector('#contenedorDias');
  const elementoMes = document.querySelector('#nombreMes');
  const infoHito = document.querySelector('#infoHito');

  // Mostramos el nombre del mes y el año en la cabecera
  elementoMes.textContent = `${nombresMeses[mes]} ${anio}`;

  // Ocultamos el cuadro de info si estaba visible de antes
  infoHito.classList.add('oculto');
  infoHito.textContent = '';

  // ---- ¿Qué día de la semana es el 1° del mes? ----
  // Eso nos dice cuántos espacios vacíos poner al principio
  const primerDiaSemana = new Date(anio, mes, 1).getDay();

  // ---- ¿Cuántos días tiene el mes? ----
  // Truco: new Date(anio, mes+1, 0) es el día 0 del mes SIGUIENTE,
  // que equivale al ÚLTIMO día del mes actual. .getDate() nos da el número.
  let totalDias = new Date(anio, mes + 1, 0).getDate();

  // Para febrero aplicamos el cálculo de bisiesto (aunque el truco de arriba
  if (mes === 1) {
    totalDias = esBisiesto(anio) ? 29 : 28;
  }

  // ---- Limpiamos el contenedor para redibujar desde cero ----
  contenedor.innerHTML = '';
  // Si el 1° cae en miércoles (día 3), ponemos 3 celdas vacías
  for (let i = 0; i < primerDiaSemana; i++) {
    contenedor.innerHTML += `<div class="dia-vacio"></div>`;
  }

  for (let dia = 1; dia <= totalDias; dia++) {

    // ¿Es hoy?
    const esHoy = (
      dia === fechaActual.getDate() &&
      mes === fechaActual.getMonth() &&
      anio === fechaActual.getFullYear()
    );

    // ¿Tiene algún hito?
    const hitoDelDia = listaDeHitos.find(h => h.dia === dia && h.mes === mes);

    // Armamos las clases CSS según lo que encontramos
    let clases = "dia-celda";
    if (esHoy)       clases += " hoy";
    if (hitoDelDia)  clases += " evento-marcado";

    // Creamos la celda con el número y la agregamos al contenedor
    // title="..." es el texto que aparece al pasar el mouse por encima
    contenedor.innerHTML += `
      <div class="${clases}"
           data-dia="${dia}"
           data-mes="${mes}"
           title="${hitoDelDia ? hitoDelDia.descripcion : ''}">
        ${dia}
      </div>`;
  }

  // Agregar evento click a todas las celdas con hito
  document.querySelectorAll('.evento-marcado').forEach(celda => {
    celda.addEventListener('click', () => {

      // Obtenemos el día y mes del atributo data-* que guardamos antes
      const d = parseInt(celda.dataset.dia);
      const m = parseInt(celda.dataset.mes);

      // Buscamos el hito correspondiente
      const hito = listaDeHitos.find(h => h.dia === d && h.mes === m);

      if (hito) {
        // Mostramos el cuadro de info y escribimos el mensaje
        infoHito.classList.remove('oculto');
        infoHito.textContent = `📌 ${nombresMeses[m]} ${d}: ${hito.descripcion}`;
      }
    });
  });
}

// BOTONES DE NAVEGACIÓN 
document.querySelector('#btnAnterior').addEventListener('click', () => {
  // Si estamos en enero (mes 0), volvemos a diciembre del año anterior
  mesActual--;
  if (mesActual < 0) {
    mesActual = 11;
    anioActual--;
  }
  generarCalendario(mesActual, anioActual);
});

document.querySelector('#btnSiguiente').addEventListener('click', () => {
  // Avanzamos un mes. Si llegamos a diciembre (mes 11), pasamos a enero del año siguiente
  mesActual++;
  if (mesActual > 11) {
    mesActual = 0;
    anioActual++;
  }
  generarCalendario(mesActual, anioActual);
});

// 7. ARRANQUE: cargamos el mes actual al abrir la página
generarCalendario(mesActual, anioActual);