let currentExpression = '';
let previousOperation = '';

function updateDisplay() {
    document.getElementById('result').value = currentExpression || '0';
    document.getElementById('previous-operation').innerText = previousOperation;
}

function appendNumber(number) {
    if (currentExpression === '0' && number !== '.') {
        currentExpression = number;
    } else {
        currentExpression += number;
    }
    updateDisplay();
}

function appendOperator(operator) {
    if (currentExpression === '' && operator === '-') {
        currentExpression = '-';
    } else if (currentExpression !== '' && !isLastCharOperator()) {
        currentExpression += ` ${operator} `;
    }
    updateDisplay();
}

function isLastCharOperator() {
    return /[\+\-\*\/]\s$/.test(currentExpression);
}

function calculateResult() {
    if (currentExpression === '' || isLastCharOperator()) return;
    
    try {
        let expressionToEval = currentExpression.replace(/×/g, '*').replace(/÷/g, '/');
        let result = eval(expressionToEval);
        
        previousOperation = currentExpression + ' =';
        currentExpression = result.toString();
        updateDisplay();
    } catch {
        document.getElementById('result').value = 'Error';
        currentExpression = '';
    }
}

function clearResult() {
    currentExpression = '';
    previousOperation = '';
    updateDisplay();
}

function deleteLast() {
    if (currentExpression.endsWith(' ')) {
        currentExpression = currentExpression.slice(0, -3);
    } else {
        currentExpression = currentExpression.slice(0, -1);
    }
    updateDisplay();
}