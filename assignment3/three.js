let string = 'INDIA';
let arr = string.split(''); // here we change the string into array //
arr.splice(3, 2, 'O', 'N', 'E', 'S', 'I', 'A');
console.log(arr.join(''));