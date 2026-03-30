const textInput = document.querySelector("#text-input");
const btnTask2 = document.querySelector("#btn-task2");
const resultTask2 = document.querySelector("#result-task2");

function analyzeText() {
    const text = textInput.value;

    // Контроль введення
    if (text.trim() === "") {
        resultTask2.textContent = "Помилка: поле тексту не може бути порожнім!";
        resultTask2.style.color = "red";
        return;
    }

    // 1. Довжина тексту (String.length)
    const length = text.length;

    // 2. Кількість голосних (українські та англійські)
    const vowelsMatch = text.match(/[аеєиіїоуюяaeiou]/gi);
    const vowelsCount = vowelsMatch ? vowelsMatch.length : 0;

    // 3. Текст у зворотному порядку
    const reversedText = text.split('').reverse().join('');

    // Виведення результату через innerHTML (щоб працювали теги <br> або <strong>)
    resultTask2.style.color = "#2c3e50";
    resultTask2.innerHTML = `
        <strong>Довжина тексту:</strong> ${length} символів<br>
        <strong>Кількість голосних:</strong> ${vowelsCount}<br>
        <strong>Реверс:</strong> ${reversedText}
    `;
}

btnTask2.addEventListener("click", analyzeText);