const tablaPrincipal = document.createElement("table");
tablaPrincipal.setAttribute("align", "center");
tablaPrincipal.setAttribute("width", "85%");

const fila = document.createElement("tr");
const celda = document.createElement("td");
fila.appendChild(celda);
tablaPrincipal.appendChild(fila);

const h1 = document.createElement("h1");
h1.textContent = "Guía Definitiva: HTML";
celda.appendChild(h1);

const pIntro = document.createElement("p");
pIntro.textContent = "Seleccione un ejercicio para practicar las etiquetas solicitadas en clase.";
celda.appendChild(pIntro);

const tablaInterna = document.createElement("table");
tablaInterna.setAttribute("align", "center");
tablaInterna.setAttribute("width", "90%");

const filaInterna = document.createElement("tr");
const celdaInterna = document.createElement("td");
filaInterna.appendChild(celdaInterna);
tablaInterna.appendChild(filaInterna);

const h2 = document.createElement("h2");
h2.textContent = "Ejercicios";
celdaInterna.appendChild(h2);

const ul = document.createElement("ul");

const li1 = document.createElement("li");
const enlace1 = document.createElement("a");
enlace1.href = "ejercicio1.html";
enlace1.textContent = "Ejercicio #1";

li1.appendChild(enlace1);
li1.appendChild(document.createElement("br"));
li1.appendChild(document.createTextNode(
  "H1–H6, varios <p>, <strong>, <em>. Tema: HTML como lenguaje de marcado (no programación)."
));
ul.appendChild(li1);

ul.appendChild(document.createElement("br"));

const li2 = document.createElement("li");
const enlace2 = document.createElement("a");
enlace2.href = "ejercicio2.html";
enlace2.textContent = "Ejercicio #2";

li2.appendChild(enlace2);
li2.appendChild(document.createElement("br"));
li2.appendChild(document.createTextNode(
  "Genera un número aleatorio entre 1 y 100 y pide al usuario que adivine el número"
));
ul.appendChild(li2);

ul.appendChild(document.createElement("br"));

const li3 = document.createElement("li");
const enlace3 = document.createElement("a");
enlace3.href = "ejercicio3.html";
enlace3.textContent = "Ejercicio #3";

li3.appendChild(enlace3);
li3.appendChild(document.createElement("br"));
li3.appendChild(document.createTextNode(
  "Sistema de registro de estudiantes: agregar y buscar por número de identificación."
));
ul.appendChild(li3);

celdaInterna.appendChild(ul);

celda.appendChild(tablaInterna);

const pFinal = document.createElement("p");
const small = document.createElement("small");
small.innerHTML = `
  Recuerde: todas las páginas deben incluir las meta etiquetas 
  <i>charset</i>, <i>description</i>, <i>keywords</i> y <i>author</i>.
`;
pFinal.appendChild(small);
celda.appendChild(pFinal);

document.body.appendChild(tablaPrincipal);
