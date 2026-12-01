'use strict';

const form = document.querySelector('form');
const results = document.querySelector('#results');

form.addEventListener('submit', function(evt) {
  evt.preventDefault();
  const value = document.querySelector('#query').value;

  fetch('https://api.tvmaze.com/search/shows?q=' + value)
    .then(function(response) {
      return response.json();
    })
    .then(function(data) {
      console.log(data);
      results.innerHTML = '';

      for (let i = 0; i < data.length; i++) {
        const show = data[i].show;
        const article = document.createElement('article');

        const h2 = document.createElement('h2');
        h2.innerText = show.name;

        const a = document.createElement('a');
        a.href = show.url;
        a.target = '_blank';
        a.innerText = show.url;

        const img = document.createElement('img');
        img.src = show.image ? show.image.medium : 'https://placehold.co/210x295?text=Not%20Found';
        img.alt = show.name;

        const div = document.createElement('div');
        div.innerHTML = show.summary;

        article.append(h2, a, img, div);
        results.append(article);
      }
    });
});