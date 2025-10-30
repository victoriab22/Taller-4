function crearElemento(etiqueta, texto, contenedor, html = false) {
  const elem = document.createElement(etiqueta);
  if (html) elem.innerHTML = texto;
  else elem.textContent = texto;
  contenedor.appendChild(elem);
  return elem;
}

const h1 = crearElemento("h1", "HTML: Lenguaje de Contenido", document.body);

crearElemento(
  "p",
  "El <strong>HTML</strong> (HyperText Markup Language) es el lenguaje estándar para la creación de páginas web. " +
  "Su función principal es <i>estructurar y dar formato al contenido</i>, permitiendo que los navegadores lo interpreten correctamente.",
  document.body,
  true
);

const h2 = crearElemento("h2", "No es un lenguaje de programación", document.body);

crearElemento(
  "p",
  "A menudo, los estudiantes confunden HTML con un lenguaje de programación. " +
  "Sin embargo, HTML <strong>no permite ejecutar lógica</strong>, ni crear algoritmos, ni hacer operaciones matemáticas. " +
  "Su objetivo es <i>describir el contenido</i> y cómo este se organiza en una página web.",
  document.body,
  true
);

const h3 = crearElemento("h3", "El concepto de marcado", document.body);

crearElemento(
  "p",
  "HTML funciona mediante <strong>etiquetas</strong> o <i>tags</i> que rodean el contenido y le otorgan significado. " +
  "Por ejemplo, la etiqueta <code>&lt;p&gt;</code> indica que el texto es un párrafo, mientras que " +
  "<code>&lt;h1&gt;</code> indica un encabezado principal.",
  document.body,
  true
);

const h4a = crearElemento("h4", "Estructura básica", document.body);


crearElemento(
  "p",
  "Una página HTML comienza con la declaración <code>&lt;!DOCTYPE html&gt;</code>, " +
  "seguida por las secciones <strong>&lt;head&gt;</strong> y <strong>&lt;body&gt;</strong>. " +
  "En el <i>head</i> se definen los metadatos, mientras que en el <i>body</i> se coloca el contenido visible.",
  document.body,
  true
);

const h4b = crearElemento("h4", "El rol de HTML en la web", document.body);

crearElemento(
  "p",
  "En el ecosistema web, HTML es el esqueleto. Luego se complementa con " +
  "<strong>CSS</strong> para estilos y <strong>JavaScript</strong> para la lógica y la interactividad.",
  document.body,
  true
);

const h5 = crearElemento("h5", "Conclusión", document.body);

crearElemento(
  "p",
  "Aprender HTML es fundamental para cualquier estudiante de desarrollo web. " +
  "Recordemos: <strong>HTML no es programación</strong>, sino un <i>lenguaje de marcado</i> que define la " +
  "estructura del contenido en la web.",
  document.body,
  true
);

const pFinal = document.createElement("p");
const enlace = document.createElement("a");
enlace.textContent = "Volver a la página principal";
enlace.href = "index.html";

pFinal.appendChild(enlace);
document.body.appendChild(pFinal);
