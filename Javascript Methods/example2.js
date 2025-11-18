const students = [
  { name: "John", score: 75 },
  { name: "Aditi", score: 85 },
  { name: "Rohan", score: 92 }
];

let filteredStudents= students.filter(students=> students.score>80);
console.log(filteredStudents);