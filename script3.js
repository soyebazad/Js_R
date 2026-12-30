-function say() {
  return "Hello, World!";
}
console.log(say());
console.log(say());

function add(R, s) {
  return R + s;
}
let sum = add(0, 3);
console.log(sum);

console.log(add(4, 8)); //12
console.log(add(5, 8)); //13
console.log(add(4, 9)); //13
console.log(add(4, 12)); //16
console.log(add(4, 26)); //30

//pi * r * r or 3.1416
function areaOfCircle(r) {
  return 3.1416 * r * r;
}
let area0 = areaOfCircle(5);
let area3 = areaOfCircle(7);
let area2 = areaOfCircle(9);
let area5 = areaOfCircle(10);

console.log("Area of the Circle of area0 is", area0, "Meter");

console.log(`Area of the Circle of area0 is ${area0} Meter`); //literal string, backtik
// console.log("Area of the Circle is ", area3);
// console.log("Area of the Circle is ", area2);
// console.log("Area of the Circle is ", area5);

function toCelcius(f) {
  return ((f - 32) * 5) / 9;
}
console.log(toCelcius(32)); //0
console.log(toCelcius(212)); //100

//fat arrow, arrow function
const functionName = () => {};