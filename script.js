let expression = '';
let result = 0;

function appendToDisplay(value) {
    expression += value;
    updateDisplay();
}

function clearDisplay() {
    expression = '';
    result = 0;
    updateDisplay();
}

function backspace() {
    expression = expression.slice(0, -1);
    updateDisplay();
}

function calculate() {
    try {
        // Replace × with * for evaluation
        const evalExpression = expression;
        result = eval(evalExpression);
        
        // Check if result is valid
        if (!isFinite(result) || isNaN(result)) {
            result = 'Error';
        }
        
        expression = result.toString();
        updateDisplay();
    } catch (error) {
        result = 'Error';
        expression = '';
        updateDisplay();
    }
}

function updateDisplay() {
    const expressionEl = document.getElementById('expression');
    const resultEl = document.getElementById('result');
    
    expressionEl.textContent = expression || '';
    resultEl.textContent = expression || '0';
}

// Keyboard support
document.addEventListener('keydown', (e) => {
    const key = e.key;
    
    if (/[0-9]/.test(key)) {
        appendToDisplay(key);
    } else if (['+', '-', '*', '/'].includes(key)) {
        appendToDisplay(key);
    } else if (key === '.') {
        appendToDisplay('.');
    } else if (key === 'Enter' || key === '=') {
        e.preventDefault();
        calculate();
    } else if (key === 'Backspace') {
        backspace();
    } else if (key === 'Escape' || key.toLowerCase() === 'c') {
        clearDisplay();
    }
});
