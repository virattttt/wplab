const arr1 = [1, 2, 3];
const arrClone = [...arr1];

const obj1 = { a: 1, b: 2 };
const objClone = { ...obj1 };

const arr2 = [4, 5]; 
const mergedArray = [...arr1, ...arr2];

const obj2 = { c: 3 };
const mergedObject = { ...obj1, ...obj2 };  

console.log(arrClone);
console.log(objClone);
console.log(mergedArray);
console.log(mergedObject);
