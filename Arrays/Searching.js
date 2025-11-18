let students = [
{name: "Alice", marks: 85},
{name: "Bob", marks: 92},
{name: "Charlie", marks: 78},
{name: "David", marks: 90},
{name: "Eve", marks: 88}
];

let highest=students.find(s=> s.marks===Math.max(...students.map(s=>s.marks)));
console.log(highest);

let avgerageMarks=students.some(s=> s.marks<60);
console.log(avgerageMarks);

let allPassed=students.every(s=> s.marks>30);
console.log(allPassed);