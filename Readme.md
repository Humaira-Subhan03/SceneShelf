# SceneShelf

CineVault is a simple Movie Watchlist web application built using Express.js, HTML, CSS, and JavaScript. The purpose of this project is to practice CRUD (Create, Read, Update, Delete) operations by building both the backend and the frontend.

## Features

- Add a new movie to the watchlist.
- View all movies.
- Edit movie details.
- Delete a movie.
- Display the current watchlist in a clean interface.

## Technologies Used

- HTML
- CSS
- JavaScript
- Express.js
- Node.js

## Project Structure

```
SceneShelf/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

## How to Run

1. Open the project folder in VS Code.
2. Install the required packages by running:

```bash
npm install
```

3. Start the server:

```bash
node server.js
```

4. Open your browser and visit:

```
http://localhost:3000
```

## API Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | / | Welcome message |
| GET | /movies | Get all movies |
| GET | /movies/:id | Get a single movie by ID |
| POST | /movies | Add a new movie |
| PUT | /movies/:id | Update a movie |
| DELETE | /movies/:id | Delete a movie |

## Notes

- This project uses an in-memory array to store movie data, so all movies are removed when the server is restarted.
- No database is used in this project because it was not required for the assignment.

## Author

Humaira Subhan

BS Software Engineering  
Sindh Madressatul Islam University (SMIU)