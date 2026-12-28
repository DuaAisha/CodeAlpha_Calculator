let display = document.getElementById("display");

function addToDisplay(value) {

    if (display.value === "0" || display.value === "Error") {
        display.value = value;
    } else {
        display.value += value;
    }
}

function clearDisplay() {
    display.value = "0";
}

function deleteNumber() {
    display.value = display.value.slice(0, -1);

    if (display.value === "") {
        display.value = "0";
    }
}

function calculateResult() {

    try {

        let expression = display.value;

        if (!/^[0-9+\-*/%. ]+$/.test(expression)) {
            display.value = "Error";
            return;
        }

        if (/[+\-*/%.]$/.test(expression)) {
            display.value = "Error";
            return;
        }

        let result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(result)) {
            display.value = "Error";
        } else {
            display.value = String(
                Number(result.toFixed(10))
            );
        }

    } catch (error) {
        display.value = "Error";
    }
}

document.addEventListener("keydown", function(event) {

    let key = event.key;

    if ("0123456789.".includes(key) && key !== "") {
        addToDisplay(key);
    }

    else if (["+", "-", "*", "/", "%"].includes(key)) {
        addToDisplay(key);
    }

    else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculateResult();
    }

    else if (key === "Backspace") {
        event.preventDefault();
        deleteNumber();
    }

    else if (key === "Escape") {
        clearDisplay();
    }

});
