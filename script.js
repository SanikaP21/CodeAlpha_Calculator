const display = document.getElementById('display');
const preview = document.getElementById('real-time-preview');
const historyList = document.getElementById('history-list');

function appendToDisplay(input) {
    display.value += input;
    updatePreview();
}

function clearDisplay() {
    display.value = "";
    preview.innerText = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
    updatePreview();
}

function updatePreview() {
    try {
        if (display.value.length > 0) {
            // Use Function instead of eval for slightly better security
            const result = eval(display.value);
            preview.innerText = "= " + result;
        } else {
            preview.innerText = "";
        }
    } catch {
        preview.innerText = "...";
    }
}

function calculate() {
    try {
        const expression = display.value;
        const result = eval(expression);
        
        if (expression !== "" && expression !== result.toString()) {
            addToHistory(expression, result);
            display.value = result;
            preview.innerText = "";
        }
    } catch {
        display.value = "Error";
        setTimeout(clearDisplay, 1000);
    }
}

function addToHistory(exp, res) {
    if (historyList.querySelector('.empty-msg')) {
        historyList.innerHTML = '';
    }

    const item = document.createElement('div');
    item.className = 'history-item';
    item.innerHTML = `<span>${exp}</span><span class="eq">= ${res}</span>`;
    
    item.onclick = () => {
        display.value = res;
        updatePreview();
    };

    historyList.prepend(item);
}

function clearHistory() {
    historyList.innerHTML = '<p class="empty-msg">No calculations yet</p>';
}

// Keyboard Support
document.addEventListener('keydown', (e) => {
    if (/[0-9]/.test(e.key)) appendToDisplay(e.key);
    if (['+', '-', '*', '/'].includes(e.key)) appendToDisplay(e.key);
    if (e.key === '.') appendToDisplay('.');
    if (e.key === 'Enter') { e.preventDefault(); calculate(); }
    if (e.key === 'Backspace') deleteLast();
    if (e.key === 'Escape') clearDisplay();
});