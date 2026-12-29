// Массив вопросов и правильных ответов
const quiz = [
    {
 question: "Какого цвета небо?",
 variant: ["Красный", "Синий", "Зеленый"],
 resalt: 1 // номер правильного ответа
    },
    {
 question: "Сколько дней в неделе?",
 variant: ["Шесть", "Семь", "Восемь"],
        resalt:1    },
    {
 question: "Сколько у человека пальцев на одной руке?",
 variant: ["Четыре", "Пять", "Шесть"],
        resalt: 1
    }
];

// Переменная для подсчета правильных ответов
let resalt = 0;

// Цикл для прохождения каждого вопроса
for (let i = 0; i < quiz.length; i++) {
    // Вывод вопроса и вариантов ответов
    let question = quiz[i].question;
    let variant = quiz[i].variant;
    
    // Создание строки с вариантами ответов
    let options = "";
    for (let j = 0; j < variant.length; j++) {
options += `${j + 1}. ${variant[j]}$\n$`;    }
    
    // Запрос ответа у пользователя
let answer = prompt(`${question}\n${options}`);
    // Проверка ответа и подсчет правильных ответов
    if (parseInt(answer) === quiz[i].resalt) {
        resalt++;
    }
}

// Вывод результата
alert(`Вы правильно ответили на ${resalt} из ${quiz.length} вопросов.`);
