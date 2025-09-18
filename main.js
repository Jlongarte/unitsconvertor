const button = document.querySelector("button");

button.addEventListener("click", () => {
  let seleccionado = document.querySelector('input[name="conversion"]:checked');
  const inputElement = document.getElementById("inputValue");
  let inputValue = parseFloat(inputElement.value);
  let resultado = document.getElementById("resultado");

  if (!seleccionado) {
    resultado.innerText = "⚠️ Por favor selecciona una opción.";
    return;
  }

  if (isNaN(inputValue)) {
    resultado.innerText = "⚠️ Ingresa un número válido.";
    return;
  }

  let conversion;
  switch (seleccionado.value) {
    case "feet":
      conversion = inputValue * 3.281;
      resultado.innerText = conversion + " feet";
      break;
    case "gallon":
      conversion = inputValue * 0.264;
      resultado.innerText = conversion + " gallons";
      break;
    case "pound":
      conversion = inputValue * 2.204;
      resultado.innerText = conversion + "pounds";
      break;
    default:
      resultado.innerText = "Error en la conversión.";
  }

  inputElement.value = "";
});
