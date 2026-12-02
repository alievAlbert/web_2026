function findLongestPrefix(strs){
    if (strs.length === 0)
        return "";

    const firstWord = strs[0];
    let longest = "";

    for (let i = 0; i < firstWord.length - 1; i++){
        for (let j = i + 2; j <= firstWord.length; j++){
            let sub = firstWord.slice(i, j);
            if (sub.length > longest.length && strs.every(s => s.includes(sub)))
                longest = sub;
        }
    }

    return longest;
}

const strs1 = ["цветок","поток","хлопок"];
console.log("1 пример: ", findLongestPrefix(strs1));

const strs2 = ["собака","гоночная машина","машина"];
console.log("2 пример: ", findLongestPrefix(strs2));