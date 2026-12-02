function pickPropArray(arr, prop){
    const resultArray = [];
    for (const arrItem of arr){
        if (Object.hasOwn(arrItem, prop))
            resultArray.push(arrItem[prop]);
    }
    return resultArray;
}

const students = [
    {name: "pavel", age: 20},
    {name: "dima", age: 18},
    {name: "alexey", age: 19},
    {name: "albert", age: 18}
];

const result = pickPropArray(students, "age");

console.log(result);