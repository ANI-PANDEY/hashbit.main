function correctfn(str, wrong, correct) {
    return str.replace(wrong, correct);
}

let sentence = "I like coffee";
let result = correctfn(sentence, "coffee", "tea");
console.log(result);