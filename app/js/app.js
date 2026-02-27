"use strict";

const XP_POR_DIFICULTAD = Object.freeze({
  facil: 10,
  normal: 25,
  dificil: 50
});

const ESTADO_PENDIENTE = "PENDIENTE";
const ESTADO_SUCCESFUL = "SUCCESFUL";

let misiones = [];
let secuenciaMision = 0;

const formulario = document.getElementById("form-mision");
const listaMisiones = document.getElementById("lista-misiones");
const listaVacia = document.getElementById("lista-vacia");
const xpGlobalElemento = document.getElementById("xp-global");
const categoriaGlobalElemento = document.getElementById("categoria-global");

function crearIdMision() {
  secuenciaMision += 1;
  return `mision-${Date.now()}-${secuenciaMision}`;
}

function crearMision({ nombre, descripcion, dificultad }) {
  const nombreLimpio = String(nombre).trim();
  const descripcionLimpia = String(descripcion).trim();
  const dificultadLimpia = String(dificultad).trim().toLowerCase();

  if (!nombreLimpio || !descripcionLimpia) {
    throw new Error("El nombre y la descripción son obligatorios.");
  }

  if (!Object.prototype.hasOwnProperty.call(XP_POR_DIFICULTAD, dificultadLimpia)) {
    throw new Error("La dificultad seleccionada no es válida.");
  }

  const misionCreada = {
    id: crearIdMision(),
    nombre: nombreLimpio,
    descripcion: descripcionLimpia,
    dificultad: dificultadLimpia,
    xp: XP_POR_DIFICULTAD[dificultadLimpia],
    estado: ESTADO_PENDIENTE
  };

  misiones = [...misiones, misionCreada];
  console.log("[MISION_CREADA]", misionCreada);
  actualizarUI();

  return misionCreada;
}

function marcarMisionComoCompletada(id) {
  let huboCambio = false;

  misiones = misiones.map((mision) => {
    if (mision.id !== id) {
      return mision;
    }

    if (mision.estado === ESTADO_SUCCESFUL) {
      return mision;
    }

    huboCambio = true;
    return {
      ...mision,
      estado: ESTADO_SUCCESFUL
    };
  });

  if (huboCambio) {
    actualizarUI();
  }

  return huboCambio;
}

function calcularXpGlobal(misionesActuales) {
  return misionesActuales.reduce((acumulado, mision) => {
    if (mision.estado === ESTADO_SUCCESFUL) {
      return acumulado + mision.xp;
    }

    return acumulado;
  }, 0);
}

function obtenerCategoria(xpGlobal) {
  if (xpGlobal >= 150) {
    return "Maestro";
  }

  if (xpGlobal >= 50) {
    return "Disciplinado";
  }

  return "Aprendiz";
}

function formatearDificultad(dificultad) {
  if (dificultad === "facil") {
    return "Fácil";
  }

  if (dificultad === "dificil") {
    return "Difícil";
  }

  return "Normal";
}

function crearPildora(texto, claseExtra) {
  const span = document.createElement("span");
  span.className = `pildora ${claseExtra}`;
  span.textContent = texto;
  return span;
}

function renderizarMisiones(misionesActuales) {
  listaMisiones.innerHTML = "";

  if (misionesActuales.length === 0) {
    listaVacia.hidden = false;
    return;
  }

  listaVacia.hidden = true;

  misionesActuales.forEach((mision) => {
    const item = document.createElement("li");
    item.className = "mision-card";

    const cabecera = document.createElement("div");
    cabecera.className = "mision-cabecera";

    const titulo = document.createElement("h3");
    titulo.className = "mision-titulo";
    titulo.textContent = mision.nombre;

    const xp = document.createElement("strong");
    xp.textContent = `${mision.xp} XP`;

    cabecera.append(titulo, xp);

    const descripcion = document.createElement("p");
    descripcion.className = "mision-descripcion";
    descripcion.textContent = mision.descripcion;

    const meta = document.createElement("div");
    meta.className = "mision-meta";
    meta.append(
      crearPildora(`Dificultad: ${formatearDificultad(mision.dificultad)}`, ""),
      crearPildora(
        `Estado: ${mision.estado}`,
        mision.estado === ESTADO_SUCCESFUL
          ? "pildora-estado-succesful"
          : "pildora-estado-pendiente"
      )
    );

    const botonCompletar = document.createElement("button");
    botonCompletar.type = "button";
    botonCompletar.className = "boton boton-secundario";
    botonCompletar.dataset.id = mision.id;
    botonCompletar.dataset.action = "completar";
    botonCompletar.textContent =
      mision.estado === ESTADO_SUCCESFUL
        ? "Misión completada"
        : "Marcar como completada";
    botonCompletar.disabled = mision.estado === ESTADO_SUCCESFUL;

    item.append(cabecera, descripcion, meta, botonCompletar);
    listaMisiones.append(item);
  });
}

function renderizarResumen(xpGlobal, categoriaActual) {
  xpGlobalElemento.textContent = String(xpGlobal);
  categoriaGlobalElemento.textContent = categoriaActual;
}

function actualizarUI() {
  const xpGlobal = calcularXpGlobal(misiones);
  const categoriaActual = obtenerCategoria(xpGlobal);

  renderizarResumen(xpGlobal, categoriaActual);
  renderizarMisiones(misiones);
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const datos = new FormData(formulario);

  try {
    crearMision({
      nombre: datos.get("nombre"),
      descripcion: datos.get("descripcion"),
      dificultad: datos.get("dificultad")
    });

    formulario.reset();
    document.getElementById("nombre").focus();
  } catch (error) {
    window.alert(error.message);
  }
});

listaMisiones.addEventListener("click", (evento) => {
  const objetivo = evento.target;

  if (!(objetivo instanceof HTMLButtonElement)) {
    return;
  }

  if (objetivo.dataset.action !== "completar") {
    return;
  }

  marcarMisionComoCompletada(objetivo.dataset.id);
});

actualizarUI();
