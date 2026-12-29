const quiz = [
  {
    question: "Какой цвет небо?",
    options: ["1. Красный", "2. Синий", "3. Зеленый"],
    correctAnswer: 2
  },
  {
    question: "Сколько дней в неделе?",
    options: ["1. Шесть", "2. Семь", "3. Восемь"],
    correctAnswer: 2
  },
  {
    question: "Сколько у человека пальцев на одной руке?",
    options: ["1. Четыре", "2. Пять", "3. Шесть"],
    correctAnswer: 2
  }
];

function startQuiz() {
  let correct = 0;

  for (const item of quiz) {
    const answer = prompt(item.question + "\n" + item.options.join("\n"));

    if (answer === null) continue;

    const chosen = Number(answer.trim());

    if (chosen === item.correctAnswer) {
      correct++;
    }
  }

  alert("Правильных ответов: " + correct);
}