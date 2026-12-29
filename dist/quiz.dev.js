"use strict";

// Массив вопросов и правильных ответов
var quiz = [{
  question: "Какого цвета небо?",
  variant: ["Красный", "Синий", "Зеленый"],
  resalt: 1 // номер правильного ответа

}, {
  question: "Сколько дней в неделе?",
  variant: ["Шесть", "Семь", "Восемь"],
  resalt: 1
}, {
  question: "Сколько у человека пальцев на одной руке?",
  variant: ["Четыре", "Пять", "Шесть"],
  resalt: 1
}]; // Переменная для подсчета правильных ответов

var resalt = 0; // Цикл для прохождения каждого вопроса

for (var i = 0; i < quiz.length; i++) {
  // Вывод вопроса и вариантов ответов
  var question = quiz[i].question;
  var variant = quiz[i].variant; // Создание строки с вариантами ответов

  var options = "";

  for (var j = 0; j < variant.length; j++) {
    options += "".concat(j + 1, ". ").concat(variant[j], "$\n$");
  } // Запрос ответа у пользователя


  var answer = prompt("".concat(question, "\n").concat(options)); // Проверка ответа и подсчет правильных ответов

  if (parseInt(answer) === quiz[i].resalt) {
    resalt++;
  }
} // Вывод результата


alert("\u0412\u044B \u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u043E \u043E\u0442\u0432\u0435\u0442\u0438\u043B\u0438 \u043D\u0430 ".concat(resalt, " \u0438\u0437 ").concat(quiz.length, " \u0432\u043E\u043F\u0440\u043E\u0441\u043E\u0432."));