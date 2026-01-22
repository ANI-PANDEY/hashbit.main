function calculator(num1, num2, operator) {
    let result;
    switch (operator) {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '*':
            result = num1 * num2;
            break;
        case '/':
            if (num2 !== 0) {
                result = num1 / num2;
            } else {
                return "Cannot divide by zero";
            }
            break;
        default:
            return "Invalid operator";
    }
    return result;
}
console.log("Addition:", calculator(10, 5, '+'));
console.log("Division:", calculator(10, 2, '/'));