'use strict';

let list = "<li> First item </li>" +
"<li> Second item </li>" + 
"<li>Third item</li>";

document.getElementById("target").innerHTML = list;

document.getElementById("target").classList.add("my-list");