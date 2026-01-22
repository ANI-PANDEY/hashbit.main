const students = [
    { name: "Aditiyan", scores: [80, 70, 60] },
    { name: "Murari", scores: [80, 70, 90] },
    { name: "Anshul", scores: [60, 70, 80] },
    { name: "vedant", scores: [90, 90, 80, 80] },
];
let result = students.map(student => {
    // here for  calculating average we use reduce method //
    let total = student.scores.reduce((acc, curr) => acc + curr, 0);
    let avg = total / student.scores.length;
    return { name: student.name, average: avg };
});
console.log(result);