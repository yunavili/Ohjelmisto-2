'use strict';

const form = document.querySelector('form');
const results = document.querySelector('#results');

form.addEventListener('submit', function(evt) {
  evt.preventDefault();
  const value = document.querySelector('#query').value;

  fetch('https://api.chucknorris.io/jokes/search?query=' + value)
    .then(function(response) {
      return response.json();
    })
    .then(function(data) {
      results.innerHTML = '';

      for (let i = 0; i < data.result.length; i++) {
        const article = document.createElement('article');
        const p = document.createElement('p');
        p.innerText = data.result[i].value;
        article.append(p);
        results.append(article);
      }
    });
});