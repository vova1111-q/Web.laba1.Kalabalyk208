// Знаходимо елементи DOM
const inputVal = document.querySelector("#data-input");
const selectFrom = document.querySelector("#data-from");
const selectTo = document.querySelector("#data-to");
const btnTask1 = document.querySelector("#btn-task1");
const resultTask1 = document.querySelector("#result-task1");

function convertData() {
    const value = parseFloat(inputVal.value);
    
    // Контроль вхідних даних
    if (isNaN(value) || value < 0) {
        resultTask1.textContent = "Помилка: введіть коректне додатне число!";
        resultTask1.style.color = "red";
        return;
    }

    const fromIndex = parseInt(selectFrom.value);
    const toIndex = parseInt(selectTo.value);

    // Масив з назвами для гарного виводу
    const units = ["Байт", "КБ", "МБ", "ГБ", "ТБ"];

    // 1. Переводимо вхідне значення у байти
    // Наприклад, якщо з МБ (index 2), то value * (1024^2)
    const inBytes = value * Math.pow(1024, fromIndex);

    // 2. Переводимо з байтів у цільову величину
    const result = inBytes / Math.pow(1024, toIndex);

    // Вивід результату з використанням шаблонного рядка
    resultTask1.style.color = "#2c3e50";
    resultTask1.textContent = `${value} ${units[fromIndex]} дорівнює ${result.toFixed(4)} ${units[toIndex]}`;
}

// Додаємо подію
btnTask1.addEventListener("click", convertData);