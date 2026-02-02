// script.js - Offline Movie Database

const searchButton = document.getElementById('searchButton');
const searchInput = document.getElementById('searchInput');
const resultsDiv = document.getElementById('results');
const movieDetailsDiv = document.getElementById('movieDetails');

// IndexedDB setup
let db;
const DB_NAME = 'MovieSearchDB';
const DB_VERSION = 1;

// Local movie database
const movieDatabase = [
    { imdbID: "tt0848228", Title: "The Avengers", Year: "2012", Genre: "Action, Adventure, Sci-Fi", Director: "Joss Whedon", Actors: "Robert Downey Jr., Chris Evans, Scarlett Johansson", Plot: "Earth's mightiest heroes must come together and learn to fight as a team if they are going to stop the trickster Loki and his alien army from enslaving humanity.", imdbRating: "8.0", Poster: "https://m.media-amazon.com/images/M/MV5BNDYxNjQyMjAtNTdiOS00NGYwLWFmNTAtNThmYjU5ZGI2YTI1XkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg" },
    { imdbID: "tt0499549", Title: "Avatar", Year: "2009", Genre: "Action, Adventure, Fantasy", Director: "James Cameron", Actors: "Sam Worthington, Zoe Saldana, Sigourney Weaver", Plot: "A paraplegic Marine dispatched to the moon Pandora on a unique mission becomes torn between following his orders and protecting the world he feels is his home.", imdbRating: "7.9", Poster: "https://m.media-amazon.com/images/M/MV5BMTYwOTEwNjAzMl5BMl5BanBnXkFtZTcwODc5MTUwMw@@._V1_SX300.jpg" },
    { imdbID: "tt0120338", Title: "Titanic", Year: "1997", Genre: "Drama, Romance", Director: "James Cameron", Actors: "Leonardo DiCaprio, Kate Winslet, Billy Zane", Plot: "A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the luxurious, ill-fated R.M.S. Titanic.", imdbRating: "7.9", Poster: "https://m.media-amazon.com/images/M/MV5BMDdmZGU3NDQtY2E5My00ZTliLWIzOTUtMTY4ZGI1YjdiNjk3XkEyXkFqcGdeQXVyNTA4NzY1MzY@._V1_SX300.jpg" },
    { imdbID: "tt0371746", Title: "Iron Man", Year: "2008", Genre: "Action, Adventure, Sci-Fi", Director: "Jon Favreau", Actors: "Robert Downey Jr., Terrence Howard, Jeff Bridges", Plot: "After being held captive in an Afghan cave, billionaire engineer Tony Stark creates a unique weaponized suit of armor to fight evil.", imdbRating: "7.9", Poster: "https://m.media-amazon.com/images/M/MV5BMTczNTI2ODUwOF5BMl5BanBnXkFtZTcwMTU0NTIzMw@@._V1_SX300.jpg" },
    { imdbID: "tt0468569", Title: "The Dark Knight", Year: "2008", Genre: "Action, Crime, Drama", Director: "Christopher Nolan", Actors: "Christian Bale, Heath Ledger, Aaron Eckhart", Plot: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.", imdbRating: "9.0", Poster: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg" },
    { imdbID: "tt1375666", Title: "Inception", Year: "2010", Genre: "Action, Sci-Fi, Thriller", Director: "Christopher Nolan", Actors: "Leonardo DiCaprio, Marion Cotillard, Tom Hardy", Plot: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.", imdbRating: "8.8", Poster: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg" },
    { imdbID: "tt0110357", Title: "The Lion King", Year: "1994", Genre: "Animation, Adventure, Drama", Director: "Roger Allers, Rob Minkoff", Actors: "Matthew Broderick, Jeremy Irons, James Earl Jones", Plot: "A Lion cub crown prince is tricked by a treacherous uncle into thinking he caused his father's death and flees into exile in despair, only to learn in adulthood his identity and his responsibilities.", imdbRating: "8.5", Poster: "https://m.media-amazon.com/images/M/MV5BYTYxNGMyZTYtMjE3MS00MzNjLWFjNmYtMDk3N2FmM2JiM2M1XkEyXkFqcGdeQXVyNjY5NDU4NzI@._V1_SX300.jpg" },
    { imdbID: "tt0109830", Title: "Forrest Gump", Year: "1994", Genre: "Drama, Romance", Director: "Robert Zemeckis", Actors: "Tom Hanks, Robin Wright, Gary Sinise", Plot: "The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal and other historical events unfold from the perspective of an Alabama man with an IQ of 75.", imdbRating: "8.8", Poster: "https://m.media-amazon.com/images/M/MV5BNWIwODRlZTUtY2U3ZS00Yzg1LWJhNzYtMmZiYmEyNmU1NjMzXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg" },
    { imdbID: "tt0137523", Title: "Fight Club", Year: "1999", Genre: "Drama", Director: "David Fincher", Actors: "Brad Pitt, Edward Norton, Helena Bonham Carter", Plot: "An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into an anarchist organization.", imdbRating: "8.8", Poster: "https://m.media-amazon.com/images/M/MV5BNDIzNDU0YzEtYzE5Ni00ZjlkLTk5ZjgtNjM3NWE4YzA3Nzk3XkEyXkFqcGdeQXVyMjUzOTY1NTc@._V1_SX300.jpg" },
    { imdbID: "tt0111161", Title: "The Shawshank Redemption", Year: "1994", Genre: "Drama", Director: "Frank Darabont", Actors: "Tim Robbins, Morgan Freeman, Bob Gunton", Plot: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.", imdbRating: "9.3", Poster: "https://m.media-amazon.com/images/M/MV5BNDE3ODcxYzMtY2YzZC00NmNlLWJiNDMtZDViZWM2MzIxZDYwXkEyXkFqcGdeQXVyNjAwNDUxODI@._V1_SX300.jpg" },
    { imdbID: "tt0068646", Title: "The Godfather", Year: "1972", Genre: "Crime, Drama", Director: "Francis Ford Coppola", Actors: "Marlon Brando, Al Pacino, James Caan", Plot: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.", imdbRating: "9.2", Poster: "https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwNi00MTYxLWJmNWYtYzZlODY3ZTk3OTFlXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg" },
    { imdbID: "tt0071562", Title: "The Godfather Part II", Year: "1974", Genre: "Crime, Drama", Director: "Francis Ford Coppola", Actors: "Al Pacino, Robert De Niro, Robert Duvall", Plot: "The early life and career of Vito Corleone in 1920s New York City is portrayed, while his son, Michael, expands and tightens his grip on the family crime syndicate.", imdbRating: "9.0", Poster: "https://m.media-amazon.com/images/M/MV5BMWMwMGQzZTItY2JlNC00OWZiLWIyMDctNDk2ZDQ2YjRjMWQ0XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg" },
    { imdbID: "tt0108052", Title: "Schindler's List", Year: "1993", Genre: "Biography, Drama, History", Director: "Steven Spielberg", Actors: "Liam Neeson, Ralph Fiennes, Ben Kingsley", Plot: "In German-occupied Poland during World War II, industrialist Oskar Schindler gradually becomes concerned for his Jewish workforce after witnessing their persecution by the Nazis.", imdbRating: "9.0", Poster: "https://m.media-amazon.com/images/M/MV5BNDE4OTMxMTctNmRhYy00NWE2LTg3YzItYTk3M2UwOTU5Njg4XkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg" },
    { imdbID: "tt0167260", Title: "The Lord of the Rings: The Return of the King", Year: "2003", Genre: "Action, Adventure, Drama", Director: "Peter Jackson", Actors: "Elijah Wood, Viggo Mortensen, Ian McKellen", Plot: "Gandalf and Aragorn lead the World of Men against Sauron's army to draw his gaze from Frodo and Sam as they approach Mount Doom with the One Ring.", imdbRating: "9.0", Poster: "https://m.media-amazon.com/images/M/MV5BNzA5ZDNlZWMtM2NhNS00NDJjLTk4NDItYTRmY2EwMWI5MTktXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg" },
    { imdbID: "tt0120737", Title: "The Lord of the Rings: The Fellowship of the Ring", Year: "2001", Genre: "Action, Adventure, Drama", Director: "Peter Jackson", Actors: "Elijah Wood, Ian McKellen, Orlando Bloom", Plot: "A meek Hobbit from the Shire and eight companions set out on a journey to destroy the powerful One Ring and save Middle-earth from the Dark Lord Sauron.", imdbRating: "8.8", Poster: "https://m.media-amazon.com/images/M/MV5BN2EyZjM3NzUtNWUzMi00MTgxLWI0NTctMzY4M2VlOTdjZWRiXkEyXkFqcGdeQXVyNDUzOTQ5MjY@._V1_SX300.jpg" }
];

// Initialize IndexedDB
function initDB() {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    
    request.onerror = () => console.error('Database failed to open');
    
    request.onsuccess = () => {
        db = request.result;
        console.log('Database opened successfully');
        populateMovieDatabase();
    };
    
    request.onupgradeneeded = (e) => {
        db = e.target.result;
        
        // Create movies store
        if (!db.objectStoreNames.contains('movies')) {
            const movieStore = db.createObjectStore('movies', { keyPath: 'imdbID' });
            movieStore.createIndex('title', 'Title', { unique: false });
            movieStore.createIndex('year', 'Year', { unique: false });
            movieStore.createIndex('genre', 'Genre', { unique: false });
        }
        
        // Create favorites store
        if (!db.objectStoreNames.contains('favorites')) {
            const favStore = db.createObjectStore('favorites', { keyPath: 'imdbID' });
            favStore.createIndex('title', 'Title', { unique: false });
        }
        
        // Create search history store
        if (!db.objectStoreNames.contains('searchHistory')) {
            const historyStore = db.createObjectStore('searchHistory', { keyPath: 'id', autoIncrement: true });
            historyStore.createIndex('query', 'query', { unique: false });
            historyStore.createIndex('timestamp', 'timestamp', { unique: false });
        }
    };
}

// Populate movie database
function populateMovieDatabase() {
    const transaction = db.transaction(['movies'], 'readwrite');
    const store = transaction.objectStore('movies');
    
    movieDatabase.forEach(movie => {
        store.put(movie);
    });
}

// Search movies in local database
function searchMovies(query) {
    if (!db) {
        console.error('Database not initialized');
        return;
    }
    
    // Save search to history
    saveSearchHistory(query);
    
    const transaction = db.transaction(['movies'], 'readonly');
    const store = transaction.objectStore('movies');
    const request = store.getAll();
    
    request.onsuccess = () => {
        const allMovies = request.result;
        const filteredMovies = allMovies.filter(movie => 
            movie.Title.toLowerCase().includes(query.toLowerCase()) ||
            movie.Genre.toLowerCase().includes(query.toLowerCase()) ||
            movie.Director.toLowerCase().includes(query.toLowerCase()) ||
            movie.Actors.toLowerCase().includes(query.toLowerCase())
        );
        
        if (filteredMovies.length > 0) {
            displayMovies(filteredMovies);
        } else {
            resultsDiv.innerHTML = `<p class="error">No movies found for "${query}". Try searching for: Avengers, Avatar, Titanic, Iron Man, Dark Knight, Inception, Lion King, Forrest Gump, Fight Club, Shawshank, Godfather, Schindler, Lord of the Rings</p>`;
        }
    };
}

// Add movie to favorites
function addToFavorites(movie) {
    const transaction = db.transaction(['favorites'], 'readwrite');
    const store = transaction.objectStore('favorites');
    
    const favoriteMovie = {
        imdbID: movie.imdbID,
        Title: movie.Title,
        Year: movie.Year,
        Poster: movie.Poster,
        addedAt: new Date().toISOString()
    };
    
    store.add(favoriteMovie);
    
    transaction.oncomplete = () => {
        console.log('Movie added to favorites');
        updateFavoriteButton(movie.imdbID, true);
    };
    
    transaction.onerror = () => console.error('Failed to add to favorites');
}

// Remove from favorites
function removeFromFavorites(imdbID) {
    const transaction = db.transaction(['favorites'], 'readwrite');
    const store = transaction.objectStore('favorites');
    
    store.delete(imdbID);
    
    transaction.oncomplete = () => {
        console.log('Movie removed from favorites');
        updateFavoriteButton(imdbID, false);
    };
}

// Check if movie is in favorites
function checkFavorite(imdbID, callback) {
    const transaction = db.transaction(['favorites'], 'readonly');
    const store = transaction.objectStore('favorites');
    const request = store.get(imdbID);
    
    request.onsuccess = () => {
        callback(!!request.result);
    };
}

// Save search to history
function saveSearchHistory(query) {
    const transaction = db.transaction(['searchHistory'], 'readwrite');
    const store = transaction.objectStore('searchHistory');
    
    const searchEntry = {
        query: query,
        timestamp: new Date().toISOString()
    };
    
    store.add(searchEntry);
}

// Update favorite button state
function updateFavoriteButton(imdbID, isFavorite) {
    const button = document.querySelector(`[data-imdb="${imdbID}"] .favorite-btn`);
    if (button) {
        button.innerHTML = isFavorite ? '<i class="fas fa-heart"></i>' : '<i class="far fa-heart"></i>';
        button.classList.toggle('favorited', isFavorite);
    }
}

// Get movie details from local database
function fetchMovieDetails(id) {
    const transaction = db.transaction(['movies'], 'readonly');
    const store = transaction.objectStore('movies');
    const request = store.get(id);
    
    request.onsuccess = () => {
        const movie = request.result;
        if (movie) {
            displayMovieDetails(movie);
        } else {
            movieDetailsDiv.innerHTML = `<p class="error">Movie details not available.</p>`;
        }
    };
}

// Display detailed movie information
function displayMovieDetails(movie) {
    movieDetailsDiv.innerHTML = `
        <h2>${movie.Title} (${movie.Year})</h2>
        <p><strong>Genre:</strong> ${movie.Genre}</p>
        <p><strong>Director:</strong> ${movie.Director}</p>
        <p><strong>Actors:</strong> ${movie.Actors}</p>
        <p><strong>Plot:</strong> ${movie.Plot}</p>
        <p><strong>IMDb Rating:</strong> ${movie.imdbRating || 'N/A'}</p>
    `;
}

// Tab navigation (only search tab now)
document.addEventListener('DOMContentLoaded', () => {
    // Initialize IndexedDB
    initDB();
    
    // Make sample movies clickable
    const sampleMovies = [
        { imdbID: "tt0848228", Title: "The Avengers", Year: "2012", Poster: "https://m.media-amazon.com/images/M/MV5BNDYxNjQyMjAtNTdiOS00NGYwLWFmNTAtNThmYjU5ZGI2YTI1XkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg" },
        { imdbID: "tt0499549", Title: "Avatar", Year: "2009", Poster: "https://m.media-amazon.com/images/M/MV5BMTYwOTEwNjAzMl5BMl5BanBnXkFtZTcwODc5MTUwMw@@._V1_SX300.jpg" },
        { imdbID: "tt0120338", Title: "Titanic", Year: "1997", Poster: "https://m.media-amazon.com/images/M/MV5BMDdmZGU3NDQtY2E5My00ZTliLWIzOTUtMTY4ZGI1YjdiNjk3XkEyXkFqcGdeQXVyNTA4NzY1MzY@._V1_SX300.jpg" },
        { imdbID: "tt0371746", Title: "Iron Man", Year: "2008", Poster: "https://m.media-amazon.com/images/M/MV5BMTczNTI2ODUwOF5BMl5BanBnXkFtZTcwMTU0NTIzMw@@._V1_SX300.jpg" },
        { imdbID: "tt0468569", Title: "The Dark Knight", Year: "2008", Poster: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg" },
        { imdbID: "tt1375666", Title: "Inception", Year: "2010", Poster: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg" },
        { imdbID: "tt0110357", Title: "The Lion King", Year: "1994", Poster: "https://m.media-amazon.com/images/M/MV5BYTYxNGMyZTYtMjE3MS00MzNjLWFjNmYtMDk3N2FmM2JiM2M1XkEyXkFqcGdeQXVyNjY5NDU4NzI@._V1_SX300.jpg" },
        { imdbID: "tt0109830", Title: "Forrest Gump", Year: "1994", Poster: "https://m.media-amazon.com/images/M/MV5BNWIwODRlZTUtY2U3ZS00Yzg1LWJhNzYtMmZiYmEyNmU1NjMzXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg" }
    ];
    
    const movieItems = document.querySelectorAll('.movie-item');
    movieItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            fetchMovieDetails(sampleMovies[index].imdbID);
        });
    });
});

// Search when button is clicked
searchButton.addEventListener('click', () => {
    const searchTerm = searchInput.value.trim();
    if (searchTerm) searchMovies(searchTerm);
});

// Search when Enter key is pressed
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const searchTerm = searchInput.value.trim();
        if (searchTerm) searchMovies(searchTerm);
    }
});

// Display movie results
function displayMovies(movies) {
    resultsDiv.innerHTML = '';
    movieDetailsDiv.innerHTML = '';

    movies.forEach(movie => {
        const movieItem = document.createElement('div');
        movieItem.className = 'movie-item';
        movieItem.setAttribute('data-imdb', movie.imdbID);
        
        // Use placeholder image if poster is not available
        const poster = movie.Poster !== "N/A" ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Image';
        
        movieItem.innerHTML = `
            <img src="${poster}" alt="${movie.Title}">
            <h3>${movie.Title}</h3>
            <p>Year: ${movie.Year}</p>
            <button class="favorite-btn" onclick="toggleFavorite('${movie.imdbID}', event)">
                <i class="far fa-heart"></i>
            </button>
        `;
        
        movieItem.addEventListener('click', (e) => {
            if (!e.target.closest('.favorite-btn')) {
                fetchMovieDetails(movie.imdbID);
            }
        });
        
        resultsDiv.appendChild(movieItem);
        
        // Check if movie is already in favorites
        if (db) {
            checkFavorite(movie.imdbID, (isFavorite) => {
                updateFavoriteButton(movie.imdbID, isFavorite);
            });
        }
    });
}

// Toggle favorite status
function toggleFavorite(imdbID, event) {
    event.stopPropagation();
    
    if (!db) {
        console.error('Database not initialized');
        return;
    }
    
    checkFavorite(imdbID, (isFavorite) => {
        if (isFavorite) {
            removeFromFavorites(imdbID);
        } else {
            // Get movie data from the current display
            const movieElement = document.querySelector(`[data-imdb="${imdbID}"]`);
            const title = movieElement.querySelector('h3').textContent;
            const year = movieElement.querySelector('p').textContent.replace('Year: ', '');
            const poster = movieElement.querySelector('img').src;
            
            const movie = { imdbID, Title: title, Year: year, Poster: poster };
            addToFavorites(movie);
        }
    });
}