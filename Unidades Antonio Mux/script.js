// ================================
// FECHA AUTOMÁTICA
// ================================

const fecha = document.getElementById("fecha");

if(fecha){

const hoy = new Date();

fecha.innerHTML =
hoy.toLocaleDateString("es-GT");

}

// ================================
// MODO OSCURO / CLARO
// ================================

const botonModo =
document.getElementById("modoOscuro");

if(botonModo){

botonModo.addEventListener("click",()=>{

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){

botonModo.innerHTML = "☀️";

}else{

botonModo.innerHTML = "🌙";

}

});

}

// ================================
// BUSCADOR FUNCIONAL
// ================================

const buscador =
document.getElementById("buscador");

if(buscador){

buscador.addEventListener("keyup",()=>{

const texto =
buscador.value.toLowerCase();

const temas =
document.querySelectorAll(".tema");

temas.forEach((tema)=>{

const contenido =
tema.textContent.toLowerCase();

if(contenido.includes(texto)){

tema.style.display = "block";

}else{

tema.style.display = "none";

}

});

});

}

// ================================
// ANIMACIÓN AL HACER SCROLL
// ================================

const elementos =
document.querySelectorAll(".card");

const observador =
new IntersectionObserver((entradas)=>{

entradas.forEach((entrada)=>{

if(entrada.isIntersecting){

entrada.target.style.opacity = "1";
entrada.target.style.transform =
"translateY(0px)";

}

});

});

elementos.forEach((elemento)=>{

elemento.style.opacity = "0";
elemento.style.transform =
"translateY(40px)";

elemento.style.transition =
"all .8s ease";

observador.observe(elemento);

});

// ================================
// BOTÓN VOLVER ARRIBA
// ================================

const botonArriba =
document.createElement("button");

botonArriba.innerHTML = "⬆";

botonArriba.style.position = "fixed";
botonArriba.style.bottom = "90px";
botonArriba.style.right = "20px";
botonArriba.style.width = "60px";
botonArriba.style.height = "60px";
botonArriba.style.borderRadius = "50%";
botonArriba.style.border = "none";
botonArriba.style.background = "#2563eb";
botonArriba.style.color = "white";
botonArriba.style.cursor = "pointer";
botonArriba.style.fontSize = "22px";
botonArriba.style.display = "none";
botonArriba.style.zIndex = "999";

document.body.appendChild(botonArriba);

window.addEventListener("scroll",()=>{

if(window.scrollY > 500){

botonArriba.style.display = "block";

}else{

botonArriba.style.display = "none";

}

});

botonArriba.addEventListener("click",()=>{

window.scrollTo({

top:0,
behavior:"smooth"

});

});

// ================================
// EFECTO ESCRITURA HERO
// ================================

const tituloHero =
document.querySelector(".overlay h1");

if(tituloHero){

const textoOriginal =
tituloHero.textContent;

tituloHero.textContent = "";

let i = 0;

function escribir(){

if(i < textoOriginal.length){

tituloHero.textContent +=
textoOriginal.charAt(i);

i++;

setTimeout(escribir,60);

}

}

escribir();

}

// ================================
// MENSAJE DE CARGA
// ================================

window.addEventListener("load",()=>{

console.log(
"Portal de Soporte y Mantenimiento cargado correctamente."
);

});