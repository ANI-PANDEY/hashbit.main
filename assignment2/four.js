function sumOfProducts(n1, n2) {
    let sum = 0;
    while (n1 > 0 || n2 > 0) {
        let digit1 = n1 % 10;
        let digit2 = n2 % 10;
        sum += (digit1 * digit2);
        n1 = Math.floor(n1 / 10);
        n2 = Math.floor(n2 / 10);
    }
    return sum;
}
let n1 = 6;
let n2 = 34;
console.log(`Sum of products for ${n1} and ${n2}:`, sumOfProducts(n1, n2));