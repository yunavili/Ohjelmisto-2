'use strict';

const form = document.querySelector('form');

form.addEventListener('submit', function(evt) {
  evt.preventDefault();
  const value = document.querySelector('#query').value;

  fetch('https://api.tvmaze.com/search/shows?q=' + value)
    .then(function(response) {
      return response.json();
    })
    .then(function(data) {
      console.log(data);
    });
});