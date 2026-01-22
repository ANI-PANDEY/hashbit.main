let text = "Javascript is very interesting language"; 
let vowels = 0;
let consonants = 0;
for (let char of text.toLowerCase()) {
    if ("aeiou".includes(char)) {
        vowels++;
    } else if (char >= 'a' && char <= 'z') {
        consonants++;
    }
}
console.log("Vowels:", vowels);
console.log("Consonants:", consonants);