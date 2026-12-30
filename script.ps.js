//1. create a student profile with name,age, country, and fvorite language. Show introducing template literals.

const profile = {
  name: "Rupom",
  age: 18,
  country: "Bangladesh",
  favouriteLang: "JS",
};

console.log(
  `Hi, I am ${profile.name}. I am ${profile.age} years old. I am from ${profile.country}. I love ${profile.favouriteLang} programming language.`,
);

//2.

if (profile.age >= 19) {
  console.log("You're an Adult");
} else {
  console.log("You're under 18");
}

//3.

function ageAfter5Years(age) {
  return age + 5;
}
console.log(`Age after 5 years ${ageAfter5Years(profile.age)}`);

const ageAfter10Years = (age) => {
  return age + 10;
};
console.log(`Age after 10 years ${ageAfter10Years(profile.age)}`);

//4 Array of objects
const students = [
  { name: "Akash", age: 21, country: "bangladesh", marks: [80, 70, 60] },
  { name: "Sojib", age: 25, country: "bangladesh", marks: [90, 80, 50] },
  { name: "Rupom", age: 18, country: "bangladesh", marks: [85, 75] },
];

//5
console.log("5. Array", students);

//push()
students.push({
  name: "Ornob",
  age: 26,
  country: "AminBazar-Dhaka,Bangladesh",
  marks: [10, 20, 30],
});

console.log("5. PUSH", students);

//pop()
students.pop();
console.log("5. POP", students);

//unshift()

students.unshift({
  name: "Ratul",
  age: 26,
  country: "AminBazar-Dhaka,Bangladesh",
  marks: [10, 20, 30],
});
console.log("UNSHIFT", students);

//shift()
students.shift();
console.log("SHIFT", students);

//6
console.log("All Students");
//for...of loop
for (const s of students) {
  console.log(`${s.name} ${s.age} ${s.country} ${s.marks}`);
}
//7
console.log("For In Loop All Students");
//for...in loop
for (const s in students) {
  console.log(
    `${students[s].name} ${students[s].age} ${students[s].country} ${students[s].marks}`,
  );
}

//8 total and avg

function getTotal(marks) {
  let total = 0;
  for (const mark of marks) {
    total = total + mark;
  }
  return total;
}

function avg(marks) {
  return getTotal(marks) / marks.length;
}

//9
function getStatus(average) {
  if (average >= 80) {
    return "Excellent";
  } else if (average >= 60) {
    return "Good";
  } else if (average >= 40) {
    return "Pass";
  } else {
    return "Fail";
  }
}

function showResult() {
  for (const student of students) {
    const total = getTotal(student.marks);
    console.log(`Total marks of ${student.name}`, total);
    const average = avg(student.marks);
    console.log(`Average marks of ${student.name}`, average.toFixed(2));
    const status = getStatus(average);
    console.log(`Status of ${student.name} is ${status}`);
  }
}

showResult();

//10

let highest = avg(students[0].marks);
let lowest = avg(students[0].marks);
let sum = 0;

for (const s of students) {
  const average = avg(s.marks);

  if (average > highest) {
    highest = average;
  }
  if (average < lowest) {
    lowest = average;
  }

  sum = sum + average;
}
console.log(`Highest ${highest}`);
console.log(`Lowest ${lowest}`);
console.log(`Overall Average ${(sum / students.length).toFixed(2)}`);