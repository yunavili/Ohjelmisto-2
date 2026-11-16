dogs = [];
for (let i = 0; i < 6; i++) {
    let name = prompt(`Enter name of dog ${i + 1}`);
    dogs.push(name);
}

dogs.sort().reverse();

let file = "";
for (let name of dogs) {
    file += "<li>" + name + "</li>";
}

document.getElementById("list").innerHTML = file;