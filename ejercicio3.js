document.body.style.textAlign = "center";

const estudiantes = [];

const titulo = document.createElement("h1");
titulo.textContent = "📘 Registro de Estudiantes";
document.body.appendChild(titulo);

const seccionAgregar = document.createElement("div");
seccionAgregar.style.background = "white";
seccionAgregar.style.padding = "20px";
seccionAgregar.style.margin = "20px auto";
seccionAgregar.style.width = "400px";

seccionAgregar.innerHTML = `
  <h2>Agregar Estudiante</h2>
  <input id="nombre" type="text" placeholder="Nombre completo" style="width:90%;padding:8px;margin:5px;"><br>
  <input id="edad" type="number" placeholder="Edad" style="width:90%;padding:8px;margin:5px;"><br>
  <input id="id" type="text" placeholder="Número de identificación" style="width:90%;padding:8px;margin:5px;"><br>
  <button id="btnAgregar" style="padding:10px 15px;background:#0078D7;color:white;border:none;border-radius:6px;cursor:pointer;">Agregar</button>
`;
document.body.appendChild(seccionAgregar);

const seccionBuscar = document.createElement("div");
seccionBuscar.style.background = "white";
seccionBuscar.style.padding = "20px";
seccionBuscar.style.margin = "20px auto";
seccionBuscar.style.width = "400px";

seccionBuscar.innerHTML = `
  <h2>Buscar Estudiante</h2>
  <input id="idBuscar" type="text" placeholder="Ingrese número de identificación" style="width:90%;padding:8px;margin:5px;"><br>
  <button id="btnBuscar" style="padding:10px 15px;background:#28a745;color:white;border:none;border-radius:6px;cursor:pointer;">Buscar</button>
`;
document.body.appendChild(seccionBuscar);


const resultado = document.createElement("p");
resultado.style.marginTop = "20px";
resultado.style.fontWeight = "bold";
document.body.appendChild(resultado);

document.getElementById("btnAgregar").addEventListener("click", () => {
  const nombre = document.getElementById("nombre").value.trim();
  const edad = document.getElementById("edad").value.trim();
  const id = document.getElementById("id").value.trim();

  if (!nombre || !edad || !id) {
    resultado.style.color = "red";
    resultado.textContent = " Todos los campos son obligatorios.";
    return;
  }

  if (estudiantes.some(e => e.id === id)) {
    resultado.style.color = "orange";
    resultado.textContent = " Ya existe un estudiante con esa identificación.";
    return;
  }

  estudiantes.push({ nombre, edad, id });

  resultado.style.color = "green";
  resultado.textContent = ` Estudiante agregado: ${nombre}`;

  document.getElementById("nombre").value = "";
  document.getElementById("edad").value = "";
  document.getElementById("id").value = "";
});

document.getElementById("btnBuscar").addEventListener("click", () => {
  const idBuscar = document.getElementById("idBuscar").value.trim();

  if (!idBuscar) {
    resultado.style.color = "red";
    resultado.textContent = " Debes ingresar un número de identificación.";
    return;
  }

  const estudiante = estudiantes.find(e => e.id === idBuscar);

  if (estudiante) {
    resultado.style.color = "#0078D7";
    resultado.textContent = ` Nombre: ${estudiante.nombre}, Edad: ${estudiante.edad}, ID: ${estudiante.id}`;
  } else {
    resultado.style.color = "red";
    resultado.textContent = " Estudiante no encontrado.";
  }

  document.getElementById("idBuscar").value = "";
});
