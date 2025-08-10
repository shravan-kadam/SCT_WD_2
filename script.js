const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let currentInput = '';
let lastResult = '';

function updateDisplay(value) {
  display.value = value;
}

function calculate() {
  try {
    
    if (/[^0-9+\-*/.]/.test(currentInput)) throw "Invalid Input";
    let result = Function('"use strict";return (' + currentInput + ')')();
    if (!isFinite(result)) throw "Math Error";
    currentInput = result.toString();
    updateDisplay(currentInput);
  } catch (err) {
    updateDisplay(err);
    currentInput = '';
  }
}

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.dataset.value;
    const action = button.dataset.action;

    if (value) {
      currentInput += value;
      updateDisplay(currentInput);
    } else if (action) {
      if (action === 'clear') {
        currentInput = '';
        updateDisplay('');
      }
      if (action === 'delete') {
        currentInput = currentInput.slice(0, -1);
        updateDisplay(currentInput);
      }
      if (action === 'calculate') {
        calculate();
      }
    }
  });
});

document.addEventListener('keydown', e => {
  if (/[0-9+\-*/.]/.test(e.key)) {
    currentInput += e.key;
    updateDisplay(currentInput);
  } else if (e.key === 'Enter') {
    calculate();
  } else if (e.key === 'Backspace') {
    currentInput = currentInput.slice(0, -1);
    updateDisplay(currentInput);
  } else if (e.key === 'Escape') {
    currentInput = '';
    updateDisplay('');
  }
});
