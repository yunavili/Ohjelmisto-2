Samurai = ["Johnny Silverhand", "Kerry Eurodyne","Henry", "Bob Lunder" ];

function concat (array) {
    result = "";
    for (k of array) {
        result += k;
    }
    return result;
}

const file = concat(Samurai);
document.getElementById("result").innerHTML = file;