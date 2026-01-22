function findRootSum(num) {
    while (num > 9) {
        let sum = 0;
        // for calculating sum of digits //
        while (num > 0) {
            sum += num % 10;
            num = Math.floor(num / 10);
        }
        num = sum;
    }
    return num;
}
console.log(findRootSum(456)); 