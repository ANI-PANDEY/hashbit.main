const data = [
    { student1: { subject1: 44, subject2: 56, subject3: 87, subject4: 97, subject5: 37 } },
    { student2: { subject1: 44, subject2: 56, subject3: 87, subject4: 97, subject5: 37 } },
    { student3: { subject1: 44, subject2: 56, subject3: 87, subject4: 97, subject5: 37 } }
];
let finalOutput = data.map(item => {
    let key = Object.keys(item)[0]; 
    let subjects = item[key];     
    let marks = Object.values(subjects); 
    let total = marks.reduce((sum, m) => sum + m, 0);    
    return {
        [key]: { average: total / marks.length }
    };
});
console.log(JSON.stringify(finalOutput, null, 2));
console.log(JSON.stringify(finalOutput, null, 2)); 