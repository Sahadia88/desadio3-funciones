const azul = document.getElementById("azul");
const rojo = document.getElementById("rojo");
const verde = document.getElementById("verde");
const amarillo = document.getElementById("amarillo");

function pintarNegro(evento) {
  evento.target.style.backgroundColor = "black";
}

azul.addEventListener("click", pintarNegro);
rojo.addEventListener("click", pintarNegro);
verde.addEventListener("click", pintarNegro);
amarillo.addEventListener("click", pintarNegro);
