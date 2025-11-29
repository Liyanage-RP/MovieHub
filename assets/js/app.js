const API = "1c768e4f";

function searchMovies() {
    let text = document.getElementById("searchInput").value.trim();
    if (!text) return;

    fetch(`https://www.omdbapi.com/?apikey=${API}&s=${text}`)
        .then(res => res.json())
        .then(data => showMovies(data.Search));
}

function showMovies(list) {
    let box = document.getElementById("movieList");
    box.innerHTML = "";

    list.forEach(m => {
        box.innerHTML += `
            <div class="card" onclick="openMovie('${m.imdbID}')">
                <img src="${m.Poster}">
                <h3>${m.Title}</h3>
                <p>${m.Year}</p>
            </div>
        `;
    });
}

function openMovie(id) {
    window.location.href = `movie.html?id=${id}`;
}

function discoverMovie() {
    const words = ["love", "hero", "war", "future", "king", "space"];
    const random = words[Math.floor(Math.random() * words.length)];
    document.getElementById("searchInput").value = random;
    searchMovies();
}

function loadTopMovies() {
    const ids = ["tt1375666","tt0816692","tt0133093","tt0468569","tt0111161"];

    let box = document.getElementById("topRated");

    ids.forEach(id => {
        fetch(`https://www.omdbapi.com/?apikey=${API}&i=${id}`)
            .then(res => res.json())
            .then(m => {
                box.innerHTML += `
                    <div class="card" onclick="openMovie('${id}')">
                        <img src="${m.Poster}">
                        <h3>${m.Title}</h3>
                        <p>⭐ ${m.imdbRating}</p>
                    </div>
                `;
            });
    });
}

loadTopMovies();