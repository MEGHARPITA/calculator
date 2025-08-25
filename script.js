// script.js
let display = document.getElementById("display");

// Add number/operator to display
function appendValue(value) {
  display.value += value;
}

// Clear display
function clearDisplay() {
  display.value = "";
}

// Delete last character
function deleteLast() {
  display.value = display.value.slice(0, -1);
}

// Calculate result
function calculateResult() {
  try {
    display.value = eval(display.value); // WARNING: eval() is simple but not safe in real-world apps
  } catch {
    display.value = "Error";
  }
}
