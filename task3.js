const coeffA = document.querySelector("#coeff-a");
const coeffB = document.querySelector("#coeff-b");
const coeffC = document.querySelector("#coeff-c");
const btnTask3 = document.querySelector("#btn-task3");
const resultTask3 = document.querySelector("#result-task3");

function solveEquation() {
    const a = parseFloat(coeffA.value);
    const b = parseFloat(coeffB.value);
    const c = parseFloat(coeffC.value);

    // Контроль вхідних даних
    if (isNaN(a) || isNaN(b) || isNaN(c)) {
        resultTask3.textContent = "Помилка: всі коефіцієнти повинні бути числами!";
        resultTask3.style.color = "red";
        return;
    }

    if (a === 0) {
        resultTask3.textContent = "Помилка: Коефіцієнт 'a' не може дорівнювати нулю (це не квадратне рівняння)!";
        resultTask3.style.color = "red";
        return;
    }

    // Обчислення дискримінанта (Math.pow для ступеня)
    const D = Math.pow(b, 2) - 4 * a * c;
    
    resultTask3.style.color = "#2c3e50";

    // Аналіз дискримінанта та знаходження коренів
    if (D > 0) {
        const x1 = (-b + Math.sqrt(D)) / (2 * a);
        const x2 = (-b - Math.sqrt(D)) / (2 * a);
        resultTask3.textContent = `Дискримінант D = ${D}\nРівняння має два корені:\nx1 = ${x1.toFixed(2)}\nx2 = ${x2.toFixed(2)}`;
    } else if (D === 0) {
        const x = -b / (2 * a);
        resultTask3.textContent = `Дискримінант D = ${D}\nРівняння має один корінь:\nx = ${x.toFixed(2)}`;
    } else {
        resultTask3.textContent = `Дискримінант D = ${D}\nD < 0, рівняння не має дійсних коренів.`;
    }
}

btnTask3.addEventListener("click", solveEquation);