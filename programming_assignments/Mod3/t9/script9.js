"use strict";

const arr1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function even(array) {
    const arr2 = [];
    for (const num of array) {
        if (num % 2 === 0) {
            arr2.push(num);
        }
    }
    return arr2;
}

console.log(even(arr1));