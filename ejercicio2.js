const numeroSecreto = Math.floor(Math.random() * 100) + 1;
let intentos = 0;

const titulo = document.createElement("h1");
titulo.textContent = "Adivina el número (1 al 100)";
document.body.appendChild(titulo);

const instruccion = document.createElement("p");
instruccion.textContent = "Ingresa un número y trata de adivinarlo.";
document.body.appendChild(instruccion);

const input = document.createElement("input");
input.type = "number";
input.placeholder = "Tu número...";
input.style.padding = "10px";
input.style.width = "180px";
input.style.fontSize = "16px";
input.style.borderRadius = "6px";
input.style.border = "1px solid #ccc";
document.body.appendChild(input);

const boton = document.createElement("button");
boton.textContent = "Probar";
boton.style.marginLeft = "10px";
boton.style.padding = "10px 20px";
boton.style.fontSize = "16px";
boton.style.background = "#0078D7";
boton.style.color = "white";
boton.style.border = "none";
boton.style.borderRadius = "6px";
boton.style.cursor = "pointer";
document.body.appendChild(boton);

const resultado = document.createElement("p");
resultado.style.marginTop = "30px";
resultado.style.fontSize = "18px";
resultado.style.fontWeight = "bold";
document.body.appendChild(resultado);

boton.addEventListener("click", () => {
  const valor = Number(input.value);
  intentos++;

  if (!valor || valor < 1 || valor > 100) {
    resultado.style.color = "red";
    resultado.textContent = " Ingresa un número válido entre 1 y 100.";
    return;
  }

  if (valor === numeroSecreto) {
    resultado.style.color = "green";
    resultado.textContent = ` ¡Correcto! El número era ${numeroSecreto}. Lo lograste en ${intentos} intento(s).`;
    boton.disabled = true;
    input.disabled = true;
  } else if (valor < numeroSecreto) {
    resultado.style.color = "#0078D7";
    resultado.textContent = " El número es más ALTO.";
  } else {
    resultado.style.color = "#0078D7";
    resultado.textContent = " El número es más BAJO.";
  }

  input.value = "";
  input.focus();
});
