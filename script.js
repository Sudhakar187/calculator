const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

let currentInput = ''; // Full equation as string

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.textContent;

    if (button.classList.contains('number') || button.classList.contains('operator')) {
      // Append number or operator to the equation
      currentInput += value;
      display.value = currentInput;
    } else if (button.id === 'clear') {
      // Clear everything
      currentInput = '';
      display.value = '';
    } else if (button.id === 'equals') {
      // Evaluate the full equation
      try {
        const result = eval(currentInput); // Evaluate the string equation
        display.value = result;
        currentInput = result.toString(); // Allow further operations on result
      } catch (err) {
        display.value = 'Error';
        currentInput = '';
      }
    }
  });
});
