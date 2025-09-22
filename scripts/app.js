function agregar(valor) {
  document.getElementById("display").value += valor;
}

function calcular() {
  try {
    document.getElementById("display").value = eval(document.getElementById("display").value);
  } catch (e) {
    document.getElementById("display").value = "Error";
  }
}

function limpiar() {
  document.getElementById("display").value = "";
}
