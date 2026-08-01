const title = document.getElementById("title");
const genre = document.getElementById("genre");
const status = document.getElementById("status");
const movieForm = document.getElementById("movieForm");
const addMovie = document.getElementById("addMovie");
// const edit = document.getElementById("edit-btn");
// const dlt = document.getElementById("delete-btn");
const movieList = document.getElementById("movieList");
let editingId = null;
// fetching teh array and displaying them in a div 
async function loadMovies(){
    const response = await fetch('/movies');
    const movies = await response.json();
    movieList.innerHTML= "";
    for(const movie of movies){
        const show = document.createElement("div");
        show.className = "movie-card";
        show.innerHTML = `
        <div class="movie-header">
          <h3>🎬 ${movie.title}</h3>
        <span class="${movie.status.toLowerCase()}">
             ${movie.status}
        </span>
     </div>

     <p class="genre">
         ${movie.genre}
     </p>

    <div class="buttons">

         <button class="edit-btn" onclick="editMovie(${movie.id})">
            Edit
         </button>
         <button class="delete-btn" onclick="deleteMovie(${movie.id})">
             Delete
         </button>

    </div>
        `
        movieList.appendChild(show);
    }
};
// takin the values of the form and putting it on variable
// and also sending it to express
movieForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    const newMovie = {
        title: title.value,
        genre: genre.value,
        status: status.value
    };
    if (editingId === null) {
        await fetch("/movies", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newMovie)
        });
    } 
    else {
        await fetch(`/movies/${editingId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newMovie)
        });

        editingId = null;
        addMovie.textContent = "+ Add Movie";
    }

    movieForm.reset();

    loadMovies();

});
// delete function
async function deleteMovie(id){
    await fetch(`/movies/${id}`, {
        method: "DELETE"
    });
    loadMovies();
}
// edit function
async function editMovie(id) {

    const response = await fetch(`/movies/${id}`);
    const movie = await response.json();

    title.value = movie.title;
    genre.value = movie.genre;
    status.value = movie.status;

    editingId = id;

    addMovie.textContent = "Update Movie";
}

loadMovies();


























