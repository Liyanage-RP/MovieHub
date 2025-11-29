const API = "1c768e4f";

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

fetch(`https://www.omdbapi.com/?apikey=${API}&i=${id}`)
    .then(res => res.json())
    .then(movie => {
        document.getElementById("movieDetails").innerHTML = `
            <img src="${movie.Poster}">
            <h1>${movie.Title}</h1>
            <p><b>Year:</b> ${movie.Year}</p>
            <p><b>Genre:</b> ${movie.Genre}</p>
            <p><b>Director:</b> ${movie.Director}</p>
            <p><b>Actors:</b> ${movie.Actors}</p>
            <p><b>IMDB Rating:</b> ⭐ ${movie.imdbRating}</p>
            <p><b>Plot:</b> ${movie.Plot}</p>
        `;
    });