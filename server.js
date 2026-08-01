//  importing express here and making our application
const express = require('express');
const app = express();

app.use(express.static("public"));

// allo express tp understand the data of frontend
app.use(express.json());
// made a variable bacsuse we wanted to 
// have an id not index 
let movId = 1;

const movies = [];
// a simple response check
app.get('/', (req,res) => {
    res.send('Welcome to SceneShelf API');
});
// getting all the movies 
app.get('/movies', (req,res) => {
    res.send(movies)
})
// savin the movies title and other into a variable and
// them pushing all of them in an array

app.post('/movies',(req,res) => {
    const newMovies = {
        id: movId++,
        title: req.body.title,
        genre: req.body.genre,
        status: req.body.status

    };
    movies.push(newMovies);
    res.send(movies);
})

// finding a simgle movie by its id 
app.get('/movies/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const movie = movies.find((n) => n.id === id);
    if(!movie){
       return res.status(404).send("Movie not found");
    }else{
        res.send(movie);
    }

})

// updating the selected movie here 
app.put('/movies/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const movie = movies.find((n) => n.id === id);
    const { title, genre, status } = req.body;
    if(!movie){
       return res.status(404).send("Movie not found");
    }else{
        if(title !== undefined){
            movie.title = title;
        }
        if(genre !== undefined){
            movie.genre = genre;
        }
        if(status !== undefined){
            movie.status = status;
        }
    res.send(movie);
    }
});

// deleting the movie with the selected id 
app.delete('/movies/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = movies.findIndex((n) => n.id === id);
    if (index === -1) {
        return res.status(404).send("Movie not found");
    }
    movies.splice(index, 1);
    res.send("Movie deleted successfully");
});
// port or basically a server starter
app.listen(3000);