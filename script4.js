// int a[size] = {1, 2.3, 3, 4, 5, 6, 7, 8, 9, 10};

const cars1 = ["Audi", "ferrari", "M.benz", "Jeep"];

//console.log(cars[5]); // BMW

const name = [];

name[0] = "rupom";
name[1] = "akash.v";
name[2] = "sojib.g";
//console.log(name[1]); // Doe

const cars2 = new Array("Audi", "ferrari", "M.benz", "Jeep");

//console.log(cars2[3]); // Ford

const cars3 = ["Audi", "ferrari", "M.benz", "Jeep", 2];

cars3[0] = "Opel";
//console.log(cars3[0]);

// console.log(cars3.length);
// console.log(cars3.toString());
// console.log(typeof cars3[4]);
// console.log(cars3.at(2))

cars3.pop()
console.log(cars3.toString());
cars3.pop()
console.log(cars3.toString());
cars3.push("Toyota");
console.log(cars3.toString());