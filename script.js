// ===============================
// Get Required Elements
// ===============================
const display = document.getElementById("display");
const message = document.getElementById("message");
const historyList = document.getElementById("historyList");

// ===============================
// Load Saved History
// ===============================
window.onload = function () {
    loadHistory();
};

// ===============================
// Add Number or Operator
// ===============================
function appendValue(value) {
    message.textContent = "";
    display.value += value;
}

// ===============================
// Clear Display
// ===============================
function clearDisplay() {
    display.value = "";
    message.textContent = "";
}

// ===============================
// Delete Last Character
// ===============================
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// ===============================
// Display Error Message
// ===============================
function showMessage(text) {
    message.textContent = text;

    setTimeout(() => {
        message.textContent = "";
    }, 3000);
}

// ===============================
// Calculate Result
// ===============================
function calculate() {

    let expression = display.value.trim();

    // Empty input
    if (expression === "") {
        showMessage("Please enter a calculation.");
        return;
    }

    // Invalid operator sequence
    if (/[\+\-\*\/]{2,}/.test(expression)) {
        showMessage("Invalid expression.");
        return;
    }

    // Division by zero
    if (/\/0(?!\d)/.test(expression)) {
        showMessage("Cannot divide by zero.");
        return;
    }

    try {

        // Evaluate expression
        let result = eval(expression);

        if (!isFinite(result)) {
            showMessage("Invalid calculation.");
            return;
        }

        // Save calculation to history
        saveHistory(expression + " = " + result);

        // Display result
        display.value = result;

    } catch (error) {
        showMessage("Invalid input.");
    }
}

// ===============================
// Theme Toggle
// ===============================
function toggleTheme() {

    document.body.classList.toggle("light-mode");

    const btn = document.getElementById("themeBtn");

    if (document.body.classList.contains("light-mode")) {

        btn.innerHTML = "☀ Light Mode";

    } else {

        btn.innerHTML = "🌙 Dark Mode";
    }

}

// ===============================
// Keyboard Support
// ===============================
document.addEventListener("keydown", function (e) {

    const key = e.key;

    if (!isNaN(key) || "+-*/.%".includes(key)) {
        appendValue(key);
    }

    if (key === "Enter") {
        e.preventDefault();
        calculate();
    }

    if (key === "Backspace") {
        deleteLast();
    }

    if (key === "Escape") {
        clearDisplay();
    }

});

// ===============================
// Copy Result
// ===============================
function copyResult() {

    if (display.value === "") {
        showMessage("Nothing to copy.");
        return;
    }

    navigator.clipboard.writeText(display.value);

    showMessage("Result copied.");
}

// ===============================
// Save History
// ===============================
function saveHistory(item) {

    let history = JSON.parse(localStorage.getItem("history")) || [];

    history.unshift(item);

    if (history.length > 10) {
        history.pop();
    }

    localStorage.setItem("history", JSON.stringify(history));

    loadHistory();
}

// ===============================
// Load History
// ===============================
function loadHistory() {

    historyList.innerHTML = "";

    let history = JSON.parse(localStorage.getItem("history")) || [];

    history.forEach(item => {

        let li = document.createElement("li");

        li.textContent = item;

        historyList.appendChild(li);

    });

}

// ===============================
// Clear History
// ===============================
function clearHistory() {

    localStorage.removeItem("history");

    loadHistory();

    showMessage("History cleared.");
}