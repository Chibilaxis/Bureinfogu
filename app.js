"use strict";

/* ===== Datos ficticios ===== */
const categorias = [
  "Ilustración digital", "Pixel art", "Anime y manga", "Arte conceptual",
  "Pintura tradicional", "Dibujo a lápiz", "Diseño de personajes", "Animación"
];

const artistas = [
  { id: "a1", nombre: "Arce", color: "#3b4cca",
    bio: "Ilustradora que mezcla paisajes nocturnos con luz de neón. Trabaja casi siempre de madrugada.",
    especialidades: ["Ilustración digital", "Arte conceptual"] },
  { id: "a2", nombre: "Píxel", color: "#8fd6c0",
    bio: "Dibuja en estilo píxel. Le gusta que cada píxel tenga una razón.",
    especialidades: ["Pixel art", "Animación"] },
  { id: "a3", nombre: "Tomás", color: "#f4a98c",
    bio: "Pintor y dibujante de cosas cotidianas: frutas, ventanas y manos que cuentan historias.",
    especialidades: ["Pintura tradicional", "Dibujo a lápiz"] },
  { id: "a4", nombre: "Suzune", color: "#241b3a",
    bio: "Crea historias cortas en manga y personajes con mucho carácter para sus propios mundos.",
    especialidades: ["Anime y manga", "Diseño de personajes"] }
];

artistas.push({ id: "a5", nombre: "Dominio público", color: "#e60023",
  bio: "Obras clásicas de dominio público tomadas de Wikimedia Commons.",
  especialidades: ["Pintura tradicional"] });

const P = [
  ["#ff3d71", "#ffd23f", "#3a86ff"], ["#06d6a0", "#118ab2", "#ffd166"], ["#7b2cbf", "#ff9e00", "#fff3b0"],
  ["#ef476f", "#073b4c", "#ffd166"], ["#00bbf9", "#f15bb5", "#fee440"], ["#2b2d42", "#ff6b6b", "#4ecdc4"]
];
const wiki = (f) => "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(f) + "?width=1200";
const obra = (id, titulo, artistaId, categoria, tecnica, motivo, p, descripcion = "", extra = {}) =>
  ({ id, titulo, artistaId, categoria, tecnica, motivo, paleta: P[p], descripcion, ...extra });

const obras = [
  obra("o1", "Marea de neón", "a1", "Ilustración digital", "Pintura digital", "waves", 3, "Una ola que se vuelve ciudad al caer la noche.",
    { imagen: "https://images.stockcake.com/public/8/f/f/8ffe76de-ffc9-49f0-9138-c0d5433d46ee/electric-wave-art-stockcake.jpg"}),
  obra("o2", "Ciudad de 16 colores", "a2", "Pixel art", "Isométrico", "pixels", 1, "Una ciudad completa con una paleta de solo 16 colores.",
    { imagen: "https://img.magnific.com/fotos-premium/paisaje-urbano-pixelado-al-anochecer-colores-vibrantes-atardecer_1282444-203570.jpg?semt=ais_hybrid&w=740&q=80"}),
  obra("o3", "Último tren a Kōyō", "a4", "Anime y manga", "Tinta y tono digital", "stripes", 2, "Página final de un manga corto sobre una despedida.",
    { imagen: "https://img.magnific.com/fotos-premium/locomotora-vapor-antigua-sale-estacion-tren-al-atardecer_1180586-1866.jpg?semt=ais_hybrid&w=740&q=80"}),
  obra("o4", "Torre del eco", "a1", "Arte conceptual", "Kitbashing digital", "tri", 0, "Concepto de una torre que repite cada sonido.",
    { imagen: "https://i.etsystatic.com/43158477/r/il/38943f/4916044389/il_570xN.4916044389_m4ex.jpg"}),
  obra("o5", "Naranjas en la ventana", "a3", "Pintura tradicional", "Óleo sobre lienzo", "circles", 0, "Luz de la tarde sobre un frutero.",
    { imagen: "https://alaiganuza.com/cdn/shop/products/image_4bf1680c-e40f-4eee-879a-7cdf05bc7f2b.jpg?v=1673016853&width=1946"}),
  obra("o6", "Vidrio en la mañana", "a3", "Dibujo a lápiz", "Grafito", "stripes", 5, "",
    { imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhM8mcJ3noQCGXm1PTmeCqcOcIZZqbTx8v7VxUWSZjYmtGu1wqycMhIRQ&s=10"}),
  obra("o7", "Ojos", "a4", "Diseño de personajes", "Hoja de personaje", "circles", 1, "Estilos de ojos anime.",
    { imagen: "https://www.clipstudio.net/wp-content/uploads/2020/09/0138_008.jpg"}),
  obra("o8", "Faro en bucle", "a2", "Animación", "Cuadro a cuadro", "waves", 5, "Un faro que vigila la noche.",
    { imagen: "https://images.stockcake.com/public/4/e/f/4efa142f-3329-44a5-84f2-003d8aebddf7_large/pixelated-sea-beacon-stockcake.jpg"}),
  obra("o9", "Jardín de vidrio", "a1", "Ilustración digital", "Vectorial", "circles", 4, "",
    { imagen: "https://images.stockcake.com/public/1/c/0/1c09cbaf-df32-4e1b-8064-4a6ec73a47f4/greenhouse-architectural-sketch-stockcake.jpg"}),
  obra("o10", "Estación Lunar 9", "a1", "Arte conceptual", "Pintura de entornos", "tri", 2, "",
    { imagen: "https://img.magnific.com/foto-gratis/casa-fantasia-ilustracion-luna_23-2151627882.jpg?semt=ais_hybrid&w=740&q=80"}),
  obra("o11", "Café a las 3 a.m.", "a2", "Pixel art", "Escena nocturna", "pixels", 2, "",
    { imagen: "https://images.stockcake.com/public/6/7/b/67b3c302-6da0-4747-8cd4-1c5e40014ae8/cozy-rainy-retreat-stockcake.jpg"}),
  obra("o12", "Espinas", "a4", "Animación", "Loop de 12 cuadros", "circles", 4, "",
    { imagen: "https://img.magnific.com/foto-gratis/ilustracion-al-estilo-anime-rosa_23-2151548342.jpg?semt=ais_hybrid&w=740&q=80"}),
  obra("o13", "Lluvia", "a3", "Pintura tradicional", "Acuarela", "waves", 1, "",
    { imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlrNaq9OAh-trfGonXLtLS5vU07BbfNW4_vkXCNJGW6NUZMrwfge7leOA&s=10"}),
  obra("o14", "Perro", "a3", "Dibujo a lápiz", "Carboncillo", "stripes", 3, "",
    { imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdpiR5kNOjUEhpwqdAW0SpWcq5roIR71ruIFIJFuzyVg&s=10"}),
  obra("o15", "Hatsune Miku", "a4", "Anime y manga", "Color plano", "circles", 0, "",
    { imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlsbbZG9Prx4cumrxswq-ene5SAigKA0QtVZfg5z7aeDSCwYK2Ci56u08&s=10"}),
  obra("o16", "Anime cute", "a4", "Diseño de personajes", "Estilo cartoon", "tri", 4, "",
    { imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-aOmj1FK7hztPOrdsVV1akOEr8qPMojY4YybV5BWeboJbmcMVnPzcMeM&s=10"}),
  obra("o17", "La noche estrellada", "a5", "Pintura tradicional", "Óleo sobre lienzo", "", 0, "Vincent van Gogh, 1889.",
    { imagen: wiki("Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg"), credito: "Imagen de dominio público · Wikimedia Commons." }),
  obra("o18", "La gran ola de Kanagawa", "a5", "Pintura tradicional", "Grabado ukiyo-e", "", 1, "Katsushika Hokusai, hacia 1831.",
    { imagen: wiki("Tsunami_by_hokusai_19th_century.jpg"), credito: "Imagen de dominio público · Wikimedia Commons." }),
  obra("o19", "La Gioconda", "a5", "Pintura tradicional", "Óleo sobre madera", "", 2, "Leonardo da Vinci, hacia 1503.",
    { imagen: wiki("Mona_Lisa,_by_Leonardo_da_Vinci,_from_C2RMF_retouched.jpg"), credito: "Imagen de dominio público · Wikimedia Commons." })
];

/* ===== Utilidades de DOM (sin innerHTML) ===== */
const $ = (id) => document.getElementById(id);

function el(tag, clase, texto) {
  const nodo = document.createElement(tag);
  if (clase) nodo.className = clase;
  if (texto !== undefined) nodo.textContent = texto;
  return nodo;
}

function boton(clase, texto, datos) {
  const b = el("button", clase, texto);
  b.type = "button";
  Object.assign(b.dataset, datos);
  return b;
}

function vaciar(nodo) { nodo.replaceChildren(); }
function norm(t) { return t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim(); }
function artistaDe(obra) { return artistas.find((a) => a.id === obra.artistaId); }

/* ===== Portadas generadas (SVG original) ===== */
const NS = "http://www.w3.org/2000/svg";
function svg(tag, attrs, padre) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (padre) padre.appendChild(e);
  return e;
}
function azar(semilla) {
  let s = 0;
  for (const c of semilla) s = (s * 31 + c.charCodeAt(0)) >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

function portada(obra) {
  if (obra.imagen) {
    const img = el("img");
    img.src = obra.imagen;
    img.alt = "Obra " + obra.titulo;
    img.loading = "lazy";
    img.addEventListener("error", () => img.replaceWith(portadaGenerada(obra)));
    return img;
  }
  return portadaGenerada(obra);
}

function portadaGenerada(obra) {
  const r = azar(obra.id + obra.titulo);
  const [a, b, c] = obra.paleta;
  const h = 130 + Math.floor(r() * 130);
  const s = svg("svg", { viewBox: "0 0 200 " + h, role: "img", "aria-label": "Ilustración abstracta de " + obra.titulo });
  svg("rect", { width: 200, height: h, fill: a }, s);
  const n = obra.motivo === "pixels" ? 45 : 7;
  for (let i = 0; i < n; i++) {
    const x = r() * 200, y = r() * h, col = i % 2 ? b : c;
    if (obra.motivo === "circles") svg("circle", { cx: x, cy: y, r: 10 + r() * 35, fill: col, opacity: .85 }, s);
    else if (obra.motivo === "pixels") svg("rect", { x: Math.floor(x / 10) * 10, y: Math.floor(y / 10) * 10, width: 10, height: 10, fill: col }, s);
    else if (obra.motivo === "stripes") svg("rect", { x: x - 10, y: -40, width: 6 + r() * 14, height: 240, fill: col, transform: "rotate(20 100 75)" }, s);
    else if (obra.motivo === "tri") svg("polygon", { points: `${x},${y - 40} ${x - 30},${y + 20} ${x + 30},${y + 20}`, fill: col, opacity: .9 }, s);
    else svg("path", { d: `M0 ${y} Q50 ${y - 40} 100 ${y} T200 ${y} V${h} H0Z`, fill: col, opacity: .7 }, s);
  }
  return s;
}

/* ===== Estado y filtros ===== */
const grid = $("galeria-grid");
const buscar = $("buscar");
const fCategoria = $("f-categoria");
const fTecnica = $("f-tecnica");

function llenarSelect(select, valores, valorActual) {
  const primero = select.options[0];
  select.replaceChildren(primero);
  valores.forEach((v) => {
    const o = el("option", "", v);
    o.value = v;
    select.appendChild(o);
  });
  select.value = valorActual || "";
}

function tecnicas() { return [...new Set(obras.map((o) => o.tecnica))].sort((x, y) => x.localeCompare(y, "es")); }

function obrasFiltradas() {
  const q = norm(buscar.value);
  return obras.filter((o) => {
    const texto = norm([o.titulo, artistaDe(o).nombre, o.categoria, o.tecnica].join(" "));
    return (!q || texto.includes(q)) &&
      (!fCategoria.value || o.categoria === fCategoria.value) &&
      (!fTecnica.value || o.tecnica === fTecnica.value);
  });
}

function pintarGaleria() {
  const lista = obrasFiltradas();
  vaciar(grid);
  lista.forEach((o) => grid.appendChild(tarjeta(o)));
  if (!lista.length) grid.appendChild(el("p", "vacio", "Ninguna obra coincide. Cambia la búsqueda o usa «Limpiar filtros»."));
  $("conteo").textContent = `Mostrando ${lista.length} de ${obras.length} obras.`;
}

function tarjeta(o) {
  const card = boton("card", "", { id: o.id });
  card.setAttribute("aria-label", `Ver detalle de ${o.titulo}, de ${artistaDe(o).nombre}`);
  card.appendChild(portada(o));
  const cuerpo = el("span", "card-cuerpo");
  cuerpo.append(el("span", "card-titulo", o.titulo), el("span", "card-artista", "por " + artistaDe(o).nombre));
  const tags = el("span", "etiquetas");
  tags.append(el("span", "etiqueta", o.categoria), el("span", "etiqueta etiqueta-alt", o.tecnica));
  cuerpo.appendChild(tags);
  card.appendChild(cuerpo);
  return card;
}

/* ===== Secciones fijas: chips, collage, artistas ===== */
function pintarChips() {
  const ul = $("chips");
  categorias.forEach((c) => {
    const li = el("li");
    li.appendChild(boton("chip", c, { cat: c }));
    ul.appendChild(li);
  });
}

function avatar(a) {
  const marco = el("div", "avatar");
  const s = svg("svg", { viewBox: "0 0 40 40", "aria-hidden": "true" });
  svg("rect", { width: 40, height: 40, fill: a.color }, s);
  svg("circle", { cx: 20, cy: 16, r: 7, fill: "#fbfbfe" }, s);
  svg("path", { d: "M6 40 Q20 18 34 40Z", fill: "#fbfbfe" }, s);
  marco.appendChild(s);
  return marco;
}

function pintarArtistas() {
  const cont = $("artistas-grid");
  vaciar(cont);
  artistas.forEach((a) => {
    const card = boton("artista-card", "", { artista: a.id });
    card.setAttribute("aria-label", "Ver perfil de " + a.nombre);
    card.append(avatar(a), el("h3", "", a.nombre), el("span", "", a.especialidades.join(", ")));
    cont.appendChild(card);
  });
}

/* ===== Diálogo: detalle de obra y perfil de artista ===== */
const dialogo = $("detalle");

function abrir(nodos) {
  const cerrar = boton("btn btn-alt dialogo-cierre", "Cerrar", { cerrar: "1" });
  dialogo.replaceChildren(cerrar, ...nodos);
  if (!dialogo.open) dialogo.showModal();
}

function verObra(id) {
  const o = obras.find((x) => x.id === id);
  const a = artistaDe(o);
  const tags = el("div", "etiquetas");
  tags.append(el("span", "etiqueta", o.categoria), el("span", "etiqueta etiqueta-alt", o.tecnica));
  const por = el("p", "", "Artista: ");
  por.appendChild(boton("link-btn", a.nombre, { artista: a.id }));
  const partes = [el("h2", "", o.titulo), portada(o), por, tags, el("p", "", o.descripcion || "Esta obra aún no tiene descripción.")];
  if (o.credito) partes.push(el("p", "", o.credito));
  abrir(partes);
}

function verArtista(id) {
  const a = artistas.find((x) => x.id === id);
  const mini = el("div", "mini-grid");
  const suyas = obras.filter((o) => o.artistaId === id);
  suyas.forEach((o) => mini.appendChild(tarjeta(o)));
  const tags = el("div", "etiquetas");
  a.especialidades.forEach((e) => tags.appendChild(el("span", "etiqueta", e)));
  abrir([el("h2", "", a.nombre), tags, el("p", "", a.bio), el("h3", "", `Obras (${suyas.length})`), mini]);
}

/* ===== Delegación de eventos ===== */
document.addEventListener("click", (e) => {
  const obra = e.target.closest("[data-id]");
  const art = e.target.closest("[data-artista]");
  const chip = e.target.closest("[data-cat]");
  if (e.target === dialogo || e.target.closest("[data-cerrar]")) dialogo.close();
  else if (obra) verObra(obra.dataset.id);
  else if (art) verArtista(art.dataset.artista);
  else if (chip) {
    fCategoria.value = chip.dataset.cat;
    pintarGaleria();
    $("galeria").scrollIntoView();
  }
});

/* ===== Buscador y filtros ===== */
buscar.addEventListener("input", pintarGaleria);
fCategoria.addEventListener("change", pintarGaleria);
fTecnica.addEventListener("change", pintarGaleria);
$("filtros").addEventListener("submit", (e) => e.preventDefault());
$("limpiar").addEventListener("click", () => {
  buscar.value = ""; fCategoria.value = ""; fTecnica.value = "";
  pintarGaleria();
});

/* ===== Formulario de envío (simulado) ===== */
const form = $("form-obra");
const campos = ["titulo", "artista", "categoria", "tecnica", "descripcion", "imagen"];

function marcar(campo, mensaje) {
  $("err-" + campo).textContent = mensaje;
  const input = $(campo);
  if (mensaje) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid");
  return !mensaje;
}

function esUrlValida(texto) {
  try { const u = new URL(texto); return u.protocol === "http:" || u.protocol === "https:"; }
  catch { return false; }
}

function validar() {
  const v = {};
  campos.forEach((c) => { v[c] = $(c).value.trim(); });
  const errores = {
    titulo: !v.titulo ? "Escribe el nombre de la obra."
      : v.titulo.length < 3 ? "El nombre es muy corto. Usa al menos 3 caracteres." : "",
    artista: !v.artista ? "Escribe tu nombre o seudónimo."
      : v.artista.length < 2 ? "El nombre es muy corto. Usa al menos 2 caracteres." : "",
    categoria: !categorias.includes(v.categoria) ? "Elige una de las categorías de la lista." : "",
    tecnica: !v.tecnica ? "Escribe la técnica o el estilo."
      : v.tecnica.length < 3 ? "Usa al menos 3 caracteres, por ejemplo «Acuarela»." : "",
    descripcion: v.descripcion.length > 200 ? "La descripción pasa de 200 caracteres. Acórtala." : "",
    imagen: v.imagen && !esUrlValida(v.imagen) ? "El enlace no es válido. Debe empezar por http:// o https://." : ""
  };
  // Dato repetido: mismo título y mismo artista
  if (!errores.titulo && !errores.artista) {
    const repetida = obras.some((o) => norm(o.titulo) === norm(v.titulo) && norm(artistaDe(o).nombre) === norm(v.artista));
    if (repetida) errores.titulo = "Esa obra de ese artista ya está en la galería. Cambia el nombre.";
  }
  let ok = true;
  campos.forEach((c) => { if (!marcar(c, errores[c])) ok = false; });
  return ok ? v : null;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const estado = $("estado-envio");
  const v = validar();
  if (!v) {
    estado.textContent = "Hay campos por corregir. Revisa los mensajes en rojo.";
    return;
  }
  let a = artistas.find((x) => norm(x.nombre) === norm(v.artista));
  if (!a) {
    a = { id: "a" + (artistas.length + 1), nombre: v.artista, color: "#3b4cca",
      bio: "Artista nuevo en Bureinfogu. Aún no ha escrito su biografía.", especialidades: [v.categoria] };
    artistas.push(a);
    pintarArtistas();
  }
  const id = "o" + (obras.length + 1);
  obras.push({ id, titulo: v.titulo, artistaId: a.id, categoria: v.categoria, tecnica: v.tecnica,
    descripcion: v.descripcion, imagen: v.imagen || "", motivo: ["waves", "circles", "tri", "stripes"][obras.length % 4],
    paleta: ["#ebeaf3", "#3b4cca", "#f4a98c"] });
  form.reset();
  campos.forEach((c) => marcar(c, ""));
  llenarSelect(fTecnica, tecnicas(), fTecnica.value);
  pintarGaleria();
  estado.textContent = "Simulación: tu obra se agregó a la galería de esta página, pero no se envió a ningún servidor y desaparecerá al recargar.";
});

/* ===== Inicio ===== */
llenarSelect(fCategoria, categorias, "");
llenarSelect($("categoria"), categorias, "");
llenarSelect(fTecnica, tecnicas(), "");
pintarChips();
pintarArtistas();
pintarGaleria();

/* ===== Modo oscuro ===== */
const botonTema = $("tema");
function aplicarTema(oscuro) {
  document.documentElement.dataset.tema = oscuro ? "oscuro" : "claro";
  botonTema.textContent = oscuro ? "Modo claro" : "Modo oscuro";
  botonTema.setAttribute("aria-pressed", String(oscuro));
}
botonTema.addEventListener("click", () => aplicarTema(document.documentElement.dataset.tema !== "oscuro"));
aplicarTema(window.matchMedia("(prefers-color-scheme: dark)").matches);
