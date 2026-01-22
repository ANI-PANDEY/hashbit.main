function countWords(para) {
    // Spacing is use for splitting words //
    return para.trim().split(/\s+/).length;
}
console.log(countWords("This is a simple paragraph for testing."));