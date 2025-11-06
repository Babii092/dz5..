let numbers = [4, 7, 1, 9, 3, 10];
let max = Math.max(...numbers);
let min = Math.min(...numbers);
console.log("Максимальне:", max);
console.log("Мінімальне:", min);

let x1 = 3, y1 = 4, x2 = 7, y2 = 1;
let distance = Math.sqrt((x2 - x1)**2 + (y2 - y1)**2);
console.log("Відстань між точками:", distance);

let date = "2025-11-06";
let parts = date.split("-");
let newDate = parts[2] + "/" + parts[1] + "/" + parts[0];
console.log(newDate);

let str = "Це дуже довгий рядок, який потрібно обрізати.";
let lengthLimit = 20;
if (str.length > lengthLimit) {
  str = str.slice(0, lengthLimit - 3) + "...";
}
console.log(str);

let sentence = prompt("Введіть речення:");
let clean = sentence.replace(/\s+/g, " ").trim();
console.log(clean);

function toCamelCase(style) {
  return style.replace(/-([a-z])/g, (m, p1) => p1.toUpperCase());
}
console.log(toCamelCase("font-size"));
console.log(toCamelCase("border-left-color"));

function capitalizeWords(str) {
  return str.replace(/\b\w/g, ch => ch.toUpperCase());
}
console.log(capitalizeWords("i love java script"));
