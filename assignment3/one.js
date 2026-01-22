let states = ["Uttar Pradesh","Bihar","Assam", "Odisha", "Maharashtra", "Andhra Pradesh", "Goa"];
let output = states.filter(function(state) {
    let firstChar = state[0].toUpperCase();
    // if no vowel you have to return true
    return !['A', 'E', 'I', 'O', 'U'].includes(firstChar);
});
console.log(output);
