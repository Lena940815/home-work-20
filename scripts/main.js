// #1
const userObj = {
  firstName: "Ivan",
  lastName: "Ivanov",
  age: 31,
};
console.log(userObj);

// #2
userObj.fullName = function () {
  return `${this.firstName} ${this.lastName}`;
};
console.log(userObj.fullName());

// #3
function defUpperStr(text) {
  text = text || "default text";
  return text.toUpperCase();
}
console.log(defUpperStr("My text"));
console.log(defUpperStr());
/*
 * #4
 *
 * Створіть функцію evenFn(n), яка приймає параметром число - кількість ітерацій циклу, тобто for 0..n.
 * Функція повинна повернути масив, що складається тільки з парних значень, які генеруються в циклі.
 *
 * Причому:
 * 0 не повинен потрапляти до результуючого масиву,
 * цикл має працювати до n включно,
 * дозволено тільки оператор for.
 *
 * Наприклад:
 * evenFn(10) → [2, 4, 6, 8, 10]
 * evenFn(15) → [2, 4, 6, 8, 10, 12, 14]
 * evenFn(20) → [2, 4, 6, 8, 10, 12, 14, 16, 18, 20]
 */
function evenFn(n) {
  const myArray = [];
  for (let i = 0; i <= n; i++) {
    if (i % 2 === 0 && i !== 0) {
      myArray.push(i);
    }
  }
  return myArray;
}

// Якщо без використання if, то можна ще так отримати той самий результат, але кількість циклів буде не від 0 до n, а від 0 до n / 2 - 1
// function evenFn(n) {
//   const myArray = [];
//   for (let i = 0; i <= n / 2 - 1; i++) {
//     myArray.push((i + 1) * 2);
//   }
//   return myArray;
// }

console.log(evenFn(10)); // [2, 4, 6, 8, 10]
console.log(evenFn(15)); // [2, 4, 6, 8, 10, 12, 14]
console.log(evenFn(20)); // [2, 4, 6, 8, 10, 12, 14, 16, 18, 20]

// #5
function weekFn(n) {
  let day = n;
  switch (day) {
    case 1:
      return "Понеділок";
      break;
    case 2:
      return "Вівторок";
      break;
    case 3:
      return "Середа";
      break;
    case 4:
      return "Четвер";
      break;
    case 5:
      return "П'ятниця";
      break;
    case 6:
      return "Субота";
      break;
    case 7:
      return "Неділя";
      break;
    default:
      return null;
  }
}

console.log(weekFn(1)); // 'Понеділок'
console.log(weekFn(3)); // 'Середа'
console.log(weekFn(7)); // 'Неділя'
console.log(weekFn(9)); // null
console.log(weekFn(1.5)); // null
console.log(weekFn("2")); // null

// #6
function ageClassification(n) {
  let age =
    n <= 0
      ? null
      : n <= 24
      ? "Дитинство"
      : n <= 44
      ? "Молодість"
      : n <= 65
      ? "Зрілість"
      : n <= 75
      ? "Старість"
      : n <= 90
      ? "Довголіття"
      : n <= 122
      ? "Рекорд"
      : null;
  return age;
}
console.log("    -1 :", ageClassification(-1)); // -1 : null
console.log("     0 :", ageClassification(0)); // 0 : null
console.log("     1 :", ageClassification(1)); // 1 : Дитинство
console.log("    24 :", ageClassification(24)); // 24 : Дитинство
console.log(" 24.01 :", ageClassification(24.01)); // 24.01 : Молодість
console.log("    44 :", ageClassification(44)); // 44 : Молодість
console.log(" 44.01 :", ageClassification(44.01)); // 44.01 : Зрілість
console.log("    65 :", ageClassification(65)); // 65 : Зрілість
console.log("  65.1 :", ageClassification(65.1)); // 65.1 : Старість
console.log("    75 :", ageClassification(75)); // 75 : Старість
console.log(" 75.01 :", ageClassification(75.01)); // 75.01 : Довголіття
console.log("    90 :", ageClassification(90)); // 90 : Довголіття
console.log(" 90.01 :", ageClassification(90.01)); // 90.01 : Рекорд
console.log("   122 :", ageClassification(122)); // 122 : Рекорд
console.log("122.01 :", ageClassification(122.01)); // 122.01 : null
console.log("   150 :", ageClassification(150)); // 150 : null

console.log("    -1 :", ageClassification(-1) === null); // -1 : null
console.log("     0 :", ageClassification(0) === null); // 0 : null
console.log("     1 :", ageClassification(1) === "Дитинство"); // 1 : Дитинство
console.log("    24 :", ageClassification(24) === "Дитинство"); // 24 : Дитинство
console.log(" 24.01 :", ageClassification(24.01) === "Молодість"); // 24.01 : Молодість
console.log("    44 :", ageClassification(44) === "Молодість"); // 44 : Молодість
console.log(" 44.01 :", ageClassification(44.01) === "Зрілість"); // 44.01 : Зрілість
console.log("    65 :", ageClassification(65) === "Зрілість"); // 65 : Зрілість
console.log("  65.1 :", ageClassification(65.1) === "Старість"); // 65.1 : Старість
console.log("    75 :", ageClassification(75) === "Старість"); // 75 : Старість
console.log(" 75.01 :", ageClassification(75.01) === "Довголіття"); // 75.01 : Довголіття
console.log("    90 :", ageClassification(90) === "Довголіття"); // 90 : Довголіття
console.log(" 90.01 :", ageClassification(90.01) === "Рекорд"); // 90.01 : Рекорд
console.log("   122 :", ageClassification(122) === "Рекорд"); // 122 : Рекорд
console.log("122.01 :", ageClassification(122.01) === null); // 122.01 : null
console.log("   150 :", ageClassification(150) === null); // 150 : null

// #7
function oddFn(n) {
  let i = 0;
  const myArray1 = [];
  while (i <= n) {
    if (i % 2 !== 0) {
      myArray1.push(i);
    }
    i++;
  }
  return myArray1;
}

console.log(oddFn(10)); // [1, 3, 5, 7, 9]
console.log(oddFn(15)); // [1, 3, 5, 7, 9, 11, 13, 15]
console.log(oddFn(20)); // [1, 3, 5, 7, 9, 11, 13, 15, 17, 19]

// #8
function mainFunc(a, b, callback) {
  if (typeof callback !== "function") {
    return false;
  }
  return callback(a, b);
}

function cbRandom(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

function cbPow(num, pow) {
  return Math.pow(2, 5);
}

function cbAdd(a, b) {
  return a + b;
}

console.log(mainFunc(2, 5, cbRandom)); // цілі числа в діапазоні 2..5
console.log(mainFunc(2, 5, cbPow)); // 32
console.log(mainFunc(2, 5, cbAdd)); // 7
console.log(mainFunc(2, 5, "not a func")); // false