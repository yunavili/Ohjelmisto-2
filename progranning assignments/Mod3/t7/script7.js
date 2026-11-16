let faces = Number(prompt("Enter the number of sides on the dice: "));
let file = "";
let roll;

function diceRolls () {
    return Math.floor(Math.random() * faces) + 1;
}

do {
    roll = diceRolls();
    file += "<li>" + roll + "</li>";
} while (roll !== faces);

document.getElementById("list").innerHTML = file;

