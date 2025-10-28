// ------------ SCRIPT CALCULADORA LEGACY v1.2 ------------
// [Español]: Define la versión del script de la calculadora.
// [English]: Defines the version of the calculator script.

// NO TOCAR NADA - FUNCIONA (A VECES)
// [Español]: Advertencia de no modificar el código porque podría dejar de funcionar.
// [English]: Warning not to modify the code as it might stop working.

var buffer = "0";
// [Español]: Variable que almacena el número actual mostrado en pantalla.
// [English]: Variable that stores the current number displayed on screen.

var memoria = 0;
// [Español]: Variable que guarda el valor acumulado en memoria para las operaciones.
// [English]: Variable that stores the accumulated memory value for operations.

var ultimo_operador;
// [Español]: Guarda el último operador aritmético presionado (+, -, *, /).
// [English]: Stores the last arithmetic operator pressed (+, -, *, /).

function handleNumber(numStr) {
  // [Español]: Maneja los números ingresados por el usuario.
  // [English]: Handles the numbers entered by the user.
  if (buffer === "0") {
    // [Español]: Si el buffer es "0", reemplaza el valor por el número ingresado.
    // [English]: If the buffer is "0", replace it with the entered number.
    buffer = numStr;
  } else {
    // [Español]: Si ya hay un número, concatena el nuevo número al final.
    // [English]: If there is already a number, append the new number at the end.
    buffer += numStr;
  }
  updateScreen();
  // [Español]: Actualiza la pantalla con el nuevo valor del buffer.
  // [English]: Updates the display with the new buffer value.
}

function handleSymbol(symbol) {
  // [Español]: Maneja los símbolos u operadores (+, -, C, =, etc.).
  // [English]: Handles the symbols or operators (+, -, C, =, etc.).
  switch (symbol) {
    // [Español]: Evalúa qué tipo de símbolo se presionó.
    // [English]: Evaluates which type of symbol was pressed.
    case "C":
      // [Español]: Reinicia el buffer, la memoria y el último operador.
      // [English]: Resets buffer, memory, and last operator.
      buffer = "0";
      memoria = 0;
      ultimo_operador = null;
      break;
    case "=":
      // [Español]: Si no hay un operador previo, no hace nada.
      // [English]: If there is no previous operator, do nothing.
      if (ultimo_operador === null) {
        return;
      }
      // [Español]: Ejecuta la operación con el número actual.
      // [English]: Executes the operation with the current number.
      flushOperation(parseInt(buffer));
      ultimo_operador = null;
      buffer = "" + memoria;
      memoria = 0;
      break;
    case "+":
    case "-":
    case "*":
    case "/":
      // [Español]: Si es un operador aritmético, lo maneja con handleMath.
      // [English]: If it’s an arithmetic operator, handle it with handleMath.
      handleMath(symbol);
      break;
  }
  updateScreen();
  // [Español]: Refresca la pantalla tras procesar el símbolo.
  // [English]: Refreshes the display after processing the symbol.
}

function handleMath(symbol) {
  // [Español]: Procesa las operaciones matemáticas.
  // [English]: Processes mathematical operations.
  if (buffer === "0" && memoria === 0) {
    // [Español]: Si no hay datos aún, no realiza ninguna acción.
    // [English]: If there are no values yet, do nothing.
    return;
  }
  var intBuffer = parseInt(buffer);
  // [Español]: Convierte el valor del buffer a número entero.
  // [English]: Converts the buffer value to an integer.
  if (memoria === 0) {
    // [Español]: Si no hay memoria previa, guarda el número actual.
    // [English]: If there’s no previous memory, store the current number.
    memoria = intBuffer;
  } else {
    // [Español]: Si ya hay memoria, ejecuta la operación previa.
    // [English]: If there’s already memory, perform the previous operation.
    flushOperation(intBuffer);
  }
  ultimo_operador = symbol;
  // [Español]: Guarda el nuevo operador para la siguiente operación.
  // [English]: Saves the new operator for the next operation.
  buffer = "0";
  // [Español]: Limpia el buffer para ingresar el siguiente número.
  // [English]: Clears the buffer to input the next number.
}

function flushOperation(intBuffer) {
  // [Español]: Ejecuta la operación pendiente con el valor en memoria.
  // [English]: Executes the pending operation using the memory value.
  if (ultimo_operador === "+") {
    memoria += intBuffer;
    // [Español]: Suma el valor al acumulado.
    // [English]: Adds the value to the accumulated memory.
  } else if (ultimo_operador === "-") {
    memoria -= intBuffer;
    // [Español]: Resta el valor del acumulado.
    // [English]: Subtracts the value from the accumulated memory.
  } else if (ultimo_operador === "*") {
    memoria *= intBuffer;
    // [Español]: Multiplica el valor con el acumulado.
    // [English]: Multiplies the value with the accumulated memory.
  } else if (ultimo_operador === "/") {
    memoria /= intBuffer;
    // [Español]: Divide el acumulado entre el valor ingresado.
    // [English]: Divides the accumulated memory by the entered value.
  }
}

function updateScreen() {
  // [Español]: Actualiza el texto mostrado en el elemento de la pantalla.
  // [English]: Updates the text shown on the display element.
  var laPantalla = document.getElementById("display");
  // [Español]: Obtiene el elemento HTML que muestra los resultados.
  // [English]: Gets the HTML element that shows the results.
  laPantalla.innerText = buffer;
  // [Español]: Muestra el valor actual del buffer en pantalla.
  // [English]: Displays the current buffer value on the screen.
}

function init() {
  // [Español]: Inicializa la calculadora y configura los eventos.
  // [English]: Initializes the calculator and sets up the events.
  console.log("Calculadora inicializada...");
  // [Español]: Muestra un mensaje en la consola al iniciar.
  // [English]: Logs a message in the console when initialized.
  document
    .querySelector(".buttons")
    .addEventListener("click", function (event) {
      // [Español]: Escucha los clics en los botones y obtiene el texto del botón.
      // [English]: Listens for button clicks and gets the button text.
      buttonClick(event.target.innerText);
      // [Español]: Envía el valor del botón al manejador principal.
      // [English]: Sends the button value to the main handler.
    });
}

function buttonClick(value) {
  // [Español]: Determina si el valor clicado es número o símbolo.
  // [English]: Determines whether the clicked value is a number or a symbol.
  if (isNaN(parseInt(value))) {
    // [Español]: Si no es número, lo procesa como símbolo.
    // [English]: If it’s not a number, process it as a symbol.
    handleSymbol(value);
  } else {
    // [Español]: Si es número, lo procesa como número.
    // [English]: If it’s a number, process it as a number.
    handleNumber(value);
  }
}

init();
// [Español]: Llama a la función principal para iniciar la calculadora.
// [English]: Calls the main function to initialize the calculator.
