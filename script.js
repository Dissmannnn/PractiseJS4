console.log("=== Проверка на кредит ===");

const userAgeInput = prompt("Введите ваш возраст:");
const userIncomeInput = prompt("Введите ваш доход (₽):");
const userDelinquencyInput = prompt("Есть ли просроченные платежи? (да/нет):");

const userAge = Number(userAgeInput);
const userIncome = Number(userIncomeInput);

let userDelinquency;
if (userDelinquencyInput) {
  userDelinquency = userDelinquencyInput.toLowerCase() === "да" ? true : false;
} else {
  userDelinquency = true;
}

console.log(
  `Ваш возраст: ${userAge}, Ваш доход: ${userIncome}, Просрочки: ${userDelinquency}`
);

if (
  userAge >= 21 &&
  userAge <= 65 &&
  userIncome > 50000 &&
  userDelinquency === false
) {
  alert("Кредит одобрен!");
  console.log("Кредит одобрен!");
} else {
  alert("Кредит отклонён");
  console.log("Кредит отклонён");
  console.log("");

  if (!(userAge >= 21 && userAge <= 65)) {
    console.log("Причина отказа: Возраст должен быть от 21 до 65 лет");
  }

  if (!(userIncome > 50000)) {
    console.log("Причина отказа: Доход должен быть больше 50 000 ₽");
  }

  if (!(userDelinquency === false)) {
    console.log("Причина отказа: Есть просроченные платежи");
  }
}
