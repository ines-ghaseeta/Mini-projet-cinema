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

const API_KEY = 'da1b16ec';
const BASE_URL = 'https://www.omdbapi.com/';
const FALLBACK_POSTER = 'https://via.placeholder.com/300x450?text=Poster+Indisponible';

const movieDetailsContainer = document.getElementById('movie-details');
const backBtn = document.getElementById('btn-retour');
const movieSearchInput = document.getElementById('movie_search_input');

// Bouton retour vers la page précédente 
backBtn?.addEventListener('click', () => {
    if (window.history.length > 1) {
        window.history.back();
    } else {
        window.location.href = 'index.html';
    }
});

// redirige vers search.html (barre de recherch)
movieSearchInput?.addEventListener('input', (event) => {
    const query = event.target.value.trim();
    if (query.length >= 1) {
        window.location.href = `search.html?q=${encodeURIComponent(query)}`;
    }
});

function dateFormat(OMDbDate){
    if (!OMDbDate || OMDbDate === 'N/A'){
        return 'Non disponible';
    }
    const Moisdelannee ={
        Jan : '01', Feb: '02', Mar: '03', Apr: '04',
        May: '05', Jun: '06', Jul: '07', Aug: '08',
        Sep: '09', Oct: '10', Nov: '11', Dec: '12'
    }
    const DateComplet = OMDbDate.trim().split(' ');
    if (DateComplet.length === 3 && Moisdelannee[DateComplet[1]]){
        const jour = DateComplet[0].padStart(2, '0');
        const mois = Moisdelannee[DateComplet[1]];
        const annee = DateComplet[2];
        return `${jour}/${mois}/${annee}`;
    }
    return OMDbDate
}

function AfficherFilms(films){
    document.title =`CinéNova - ${films.Title}`

    const Poster = films.Poster && films.Poster !=='N/A' ? films.Poster : FALLBACK_POSTER;
    const DateDVD = dateFormat(films.DVD);
    const plotText = films.Plot && films.Plot !== 'N/A' ? films.Plot : 'Aucun résumé disponible pour ce film.';

//Notes
let Notes = '';
if (Array.isArray(films.Ratings) && films.Ratings.length > 0) {
    Notes = films.Ratings.map((rating) => `
        <div class="rating-pill">
            <span class="rating-source">${rating.Source}</span>
            <span class="rating-value">⭐ ${rating.Value}</span>
        </div>
    `).join('');
}

else if (films.imdbRating && films.imdbRating !== 'N/A') {
    Notes = `
        <div class="rating-pill">
            <span class="rating-source">IMDb</span>
            <span class="rating-value">⭐ ${films.imdbRating} / 10</span>
        </div>
    `;
}

else {
        Notes = '<p>Aucune note disponible.</p>';
    }
movieDetailsContainer.innerHTML = `
        <div class="films-layout">
            <div class="films-poster-box">
                <img src="${Poster}" alt="Affiche de ${films.Title}">
            </div>

            <div class="films-info-box">
                <h1>${films.Title}</h1>

                <div class="films-badges">
                    <span class="badge-info">📅 ${films.Year !== 'N/A' ? films.Year : 'Année inconnue'}</span>
                    <span class="badge-info">⏱️ ${films.Runtime !== 'N/A' ? films.Runtime : 'Durée N/A'}</span>
                    <span class="badge-info">🎬 ${films.Genre !== 'N/A' ? films.Genre : 'Genre N/A'}</span>
                    
                </div>

                <p class="films-plot">${plotText}</p>

                <div class="films-meta-grid">
                    <div class="meta-item">
                        <span class="meta-label">Réalisateur</span>
                        <span class="meta-value">${films.Director !== 'N/A' ? films.Director : 'Non renseigné'}</span>
                    </div>

                    <div class="meta-item">
                        <span class="meta-label">Acteurs principaux</span>
                        <span class="meta-value">${films.Actors !== 'N/A' ? films.Actors : 'Non renseignés'}</span>
                    </div>

                    <div class="meta-item">
                        <span class="meta-label">Sortie cinéma</span>
                        <span class="meta-value">${dateFormat(films.Released)}</span>
                    </div>

                    <div class="meta-item">
                        <span class="meta-label">Sortie DVD</span>
                        <span class="meta-value">${DateDVD}</span>
                    </div>

                    <div class="meta-item">
                        <span class="meta-label">Langue / Pays</span>
                        <span class="meta-value">${films.Language !== 'N/A' ? films.Language : 'N/A'} (${films.Country !== 'N/A' ? films.Country : 'N/A'})</span>
                    </div>

                    <div class="meta-item">
                        <span class="meta-label">Récompenses</span>
                        <span class="meta-value">${films.Awards !== 'N/A' ? films.Awards : 'Aucune'}</span>
                    </div>
                </div>

                <div class="ratings-section">
                    <h3>Notes et critiques</h3>
                    <div class="ratings-list">
                        ${Notes}
                    </div>
                </div>
            </div>
        </div>
    `;
}

async function ChargerFilm() {
    const params = new URLSearchParams(window.location.search);
    const imdbID = params.get('id');

    if (!imdbID) {
        movieDetailsContainer.innerHTML = `
            <p style="text-align: center; font-size: 1.1rem;">
                Aucun film sélectionné. Retournez à <a href="index.html" style="color: #E10600;">l'accueil</a> ou faites une <a href="search.html" style="color: #E10600;">recherche</a>.
            </p>
        `;
        return;
    }

    try {
        const url = `${BASE_URL}?apikey=${API_KEY}&i=${encodeURIComponent(imdbID)}&plot=full`;
        const response = await fetch(url);
        const data = await response.json();

        if (data.Response === 'True') {
            AfficherFilms(data);
        } else {
            movieDetailsContainer.innerHTML = '<p style="text-align: center;">Film introuvable dans la base OMDb.</p>';
        }
    } catch (error) {
        console.error('Erreur chargement détails film :', error);
        movieDetailsContainer.innerHTML = '<p style="text-align: center;">Erreur de connexion au serveur OMDb.</p>';
    }
}

window.addEventListener('DOMContentLoaded', ChargerFilm);
