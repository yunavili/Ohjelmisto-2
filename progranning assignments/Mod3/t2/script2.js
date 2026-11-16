const count = parseInt(prompt("Enter the number of participants: "));

const participants = [];

for (let i = 0; i < count; i++) {
    let name = prompt(`Enter the participant's name ${i + 1}:`);
    participants.push(name);
}

participants.sort();

let file = "";
for (let name of participants) {
    file += "<li>" + name + "</li>";
}

document.getElementById("list").innerHTML = file;
