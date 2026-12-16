const palindromes = function (proposed) {
    let lowerCase = new String(proposed).toLowerCase();
    let charsOnly = lowerCase.split("").filter(l => l.match(/[a-z0-9]/i)).join("");
    let reversed = charsOnly.split("").reverse().join("");
    return charsOnly === reversed;
};

// Do not edit below this line
module.exports = palindromes;
