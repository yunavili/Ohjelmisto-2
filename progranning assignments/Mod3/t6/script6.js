let result = 0;

let file = "";
let roll;

function diceRolls () {
    return Math.floor(Math.random() * 6) + 1;
}

do {
    roll = diceRolls();
    file += "<li>" + roll + "</li>";
} while (roll !== 6);

document.getElementById("list").innerHTML = file;

