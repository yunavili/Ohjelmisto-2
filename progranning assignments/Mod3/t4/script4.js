const numbers = [];

do {
    let num = Number(prompt("Enter a number (0 to stop): "));

    if (num === 0) {
        break;
    }
    numbers.push(num);      

} while (true);

numbers.sort((a, b) => b-a);

console.log("Numbers from the largest to the smallest: ");
for (let k of numbers) {
    console.log(k);
}
