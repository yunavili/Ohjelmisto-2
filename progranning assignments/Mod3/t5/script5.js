numbers = [];

while (true) {
    let num = Number(prompt("Enter a number:"));
    if (numbers.includes(num)) {
    console.log(`Number ${num} has already been given.`);
    break;
    }
    numbers.push(num);
}

numbers.sort((a, b) => b - a);

console.log("Numbers from the largest to the smallest: ");
for (let k of numbers) {
    console.log(k);
}