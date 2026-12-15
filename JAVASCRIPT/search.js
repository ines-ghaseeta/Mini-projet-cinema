const API_KEY = 'da1b16ec';
const BASE_URL = 'https://www.omdbapi.com/';
const FALLBACK_POSTER = 'https://via.placeholder.com/300x450?text=Poster+Indisponible';

const searchInput = document.getElementById('barre_de_recherche');
const resultsContainer = document.getElementById('Resultat_recherche');
const loadMoreBtn = document.getElementById('Charger_plus');
const resultsCountSpan = document.getElementById('nombre_resultats');

let currentQuery = '';
let currentPage = 1;
let totalResults = 0;
let debounceTimer = null;

async function fetchMovies(query, page = 1) {
    const url = `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query)}&type=movie&page=${page}`;
    const response = await fetch(url);
    return await response.json();
}

// Création d'une carte résultat : Poster + Titre + Lien vers movie.html
function createMovieCard(movie) {
    const posterSrc = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : FALLBACK_POSTER;

    const card = document.createElement('article');
    card.className = 'movie-result-card';

    card.innerHTML = `
        <img src="${posterSrc}" alt="Affiche de ${movie.Title}" loading="lazy">
        <div class="movie-result-info">
            <div>
                <h3>${movie.Title}</h3>
                <p class="movie-result-year">${movie.Year}</p>
            </div>
            <a href="movie.html?id=${movie.imdbID}" class="btn-en-savoir-plus">
                En savoir plus
            </a>
        </div>
    `;

    return card;
}

// Affichage les carte
function renderMovies(movies, append = false) {
    if (!append) {
        resultsContainer.innerHTML = '';
    }
    movies.forEach((movie) => {
        resultsContainer.appendChild(createMovieCard(movie));
    });
}

// Lancement de la recherche en temps réel
async function handleSearch(query) {
    const mainSection = document.getElementById('menu_principale');
    const novaPassSection = document.getElementById('Menu_NovaPass');
    const contactSection = document.getElementById('Menu_Contact');

    if (mainSection) mainSection.style.display = '';
    if (novaPassSection) {
        novaPassSection.style.display = 'none';
        novaPassSection.innerHTML = '';
    }
    if (contactSection) {
        contactSection.style.display = 'none';
        contactSection.innerHTML = '';
    }
    
    const trimmedQuery = query.trim();
    

    if (trimmedQuery.length < 2) {
        resultsContainer.innerHTML = '';
        loadMoreBtn.style.display = 'none';
        return;
    }

    currentQuery = trimmedQuery;
    currentPage = 1;

    try {
        const data = await fetchMovies(currentQuery, currentPage);

        if (data.Response === 'True') {
            totalResults = parseInt(data.totalResults, 10);
            if (resultsCountSpan) resultsCountSpan.textContent = `(${totalResults})`;
            renderMovies(data.Search, false);

            const displayedCount = resultsContainer.children.length;
            loadMoreBtn.style.display = displayedCount < totalResults ? 'inline-block' : 'none';
        } else {
            resultsContainer.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">Aucun film trouvé.</p>';
            if (resultsCountSpan) resultsCountSpan.textContent = '(0)';
            loadMoreBtn.style.display = 'none';
        }
    } catch (error) {
        console.error('Erreur API OMDb :', error);
        loadMoreBtn.style.display = 'none';
    }
}

// Écouteur temps réel
searchInput.addEventListener('input', (event) => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
        handleSearch(event.target.value);
    }, 350);
});

// Pas de rechargement 
searchInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        event.preventDefault();
        clearTimeout(debounceTimer);
        handleSearch(searchInput.value);
    }
});

// Bouton "Charger plus de résultats"
loadMoreBtn.addEventListener('click', async () => {
    currentPage += 1;
    loadMoreBtn.disabled = true;
    loadMoreBtn.textContent = 'Chargement...';

    try {
        const data = await fetchMovies(currentQuery, currentPage);
        if (data.Response === 'True') {
            renderMovies(data.Search, true);
            const displayedCount = resultsContainer.children.length;
            loadMoreBtn.style.display = displayedCount < totalResults ? 'inline-block' : 'none';
        }
    } catch (error) {
        console.error('Erreur pagination :', error);
    } finally {
        loadMoreBtn.disabled = false;
        loadMoreBtn.textContent = 'Charger plus de résultats';
    }
});

// Récupération automatique du mot tapé 
window.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const initialQuery = params.get('q');

    if (initialQuery) {
        searchInput.value = initialQuery;
        searchInput.focus();
        searchInput.setSelectionRange(initialQuery.length, initialQuery.length);
        handleSearch(initialQuery);
    }
});

const themeButton = document.getElementById("themes");
const root = document.documentElement;

if (localStorage.getItem("theme") === "light") {
    root.setAttribute("data-theme", "light");
    if (themeButton) themeButton.textContent = "☀️";
} else {
    if (themeButton) themeButton.textContent = "🌙";
}

themeButton?.addEventListener("click", function () {
    const estClair = root.getAttribute("data-theme") === "light";

    if (estClair) {
        root.removeAttribute("data-theme");
        themeButton.textContent = "🌙";
        localStorage.setItem("theme", "dark");
    } else {
        root.setAttribute("data-theme", "light");
        themeButton.textContent = "☀️";
        localStorage.setItem("theme", "light");
    }
});
