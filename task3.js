function spinWords(str){
    const resultArr = [];
    for (const word of str.split(' '))
    {
        if (word.length >= 5)
            resultArr.push(word.split('').reverse().join(''));
        else
            resultArr.push(word);
    }
    return resultArr.join(' ');

}

const result1 = spinWords( "Привет от Legacy" )
console.log(result1) // тевирП от ycageL

const result2 = spinWords( "This is a test" )
console.log(result2) // This is a test
