// ============================
// MODULO DE CALCULADORA v3
// Refactorización por Stiven Gonzalez
// ============================

// Variables principales
var buffer = "0";
var memoria = 0;
var ultimo_operador = null;
var historial = [];

// ============================
// Constantes y estructuras
// ============================

// 🔢 Se elimina el Magic Number
const MAX_HISTORY_ITEMS = 5;

// ⚙️ Se reemplazan condicionales por un objeto de operaciones
const OPERATIONS = {
  '+': (a, b) => a + b,
  '-': (a, b) => a - b,
  '*': (a, b) => a * b,
  '/': (a, b) => a / b
};

// ============================
// Funciones principales
// ============================

// 🧾 Extract Method → Maneja el historial en una sola función
function logHistory(logEntry) {
  historial.push(logEntry);
  if (historial.length > MAX_HISTORY_ITEMS) {
    historial.shift();
  }
  console.log(historial);
}

// 🧮 Ejecuta una operación según el operador almacenado
function flushOperation(intBuffer) {
  if (OPERATIONS[ultimo_operador]) {
    memoria = OPERATIONS[ultimo_operador](memoria, intBuffer);
  }
}

// Maneja los números que el usuario presiona
function handleNumber(numStr) {
  if (buffer === "0") {
    buffer = numStr;
  } else {
    buffer += numStr;
  }
  updateScreen();
}

// Maneja los símbolos (operadores, limpiar, igual, etc.)
function handleSymbol(symbol) {
  switch (symbol) {
    case 'C':
      buffer = "0";
      memoria = 0;
      ultimo_operador = null;
      historial = [];
      break;

    case '=':
      if (ultimo_operador === null) return;
      flushOperation(parseInt(buffer));

      // Se mueve la lógica del historial aquí (ya no está duplicada)
      const logEntryEq = memoria + " " + ultimo_operador + " " + buffer + " = " + memoria;
      logHistory(logEntryEq);

      buffer = "" + memoria;
      memoria = 0;
      ultimo_operador = null;
      break;

    case '+': case '-': case '*': case '/':
      handleMath(symbol);
      break;

    // 🧠 Operaciones científicas
    case 'sin': case 'cos': case 'tan':
      if (buffer === "0") return;
      const val = parseFloat(buffer);
      let cientifico_result = 0;

      if (symbol === 'sin') cientifico_result = Math.sin(val);
      else if (symbol === 'cos') cientifico_result = Math.cos(val);
      else if (symbol === 'tan') cientifico_result = Math.tan(val);

      buffer = "" + cientifico_result;

      // ✅ Ya no se repite el bloque: se llama a logHistory()
      const logEntrySci = `${symbol}(${val}) = ${cientifico_result}`;
      logHistory(logEntrySci);
      break;
  }
  updateScreen();
}

// Maneja operaciones matemáticas básicas
function handleMath(symbol) {
  if (buffer === "0" && memoria === 0) return;

  const intBuffer = parseInt(buffer);

  if (memoria === 0) {
    memoria = intBuffer;
  } else {
    flushOperation(intBuffer);

    // ✅ Registra el historial de operación normal
    const logEntry = memoria + " " + symbol + " " + intBuffer + " = " + memoria;
    logHistory(logEntry);
  }

  ultimo_operador = symbol;
  buffer = "0";
}

// Actualiza la pantalla de la calculadora
function updateScreen() {
  document.getElementById("display").innerText = buffer;
}

// Inicializa los botones
function init() {
  document.querySelector('.buttons').addEventListener('click', function(event) {
    buttonClick(event.target.innerText);
  });
}

// Determina si el clic fue número o símbolo
function buttonClick(value) {
  if (isNaN(parseInt(value))) {
    handleSymbol(value);
  } else {
    handleNumber(value);
  }
}

// Ejecuta la inicialización
init();
