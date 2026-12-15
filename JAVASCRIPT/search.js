// Gestion thème clair / sombre
const themeButton = document.getElementById("themes");
const root = document.documentElement;

if (localStorage.getItem("theme") === "light") {
    root.setAttribute("data-theme", "light");
    if (themeButton) themeButton.textContent = "☀️";
} else {
    if (themeButton) themeButton.textContent = "🌙";
}

themeButton?.addEventListener("click", () => {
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

const API_KEY = "da1b16ec";
const FALLBACK_POSTER = "https://via.placeholder.com/300x450?text=Poster+Indisponible";

const searchInput = document.getElementById("barre_de_recherche");
const resultsContainer = document.getElementById("Resultat_recherche");
const loadMoreBtn = document.getElementById("Charger_plus");
const nombreResultatsSpan = document.getElementById("nombre_resultats");

let rechercheActuelle = "";
let pageActuelle = 1;
let totalResultats = 0;
let timerRecherche = null;

// 1. Requête OMDb et affichage avec les classes de search.css
async function rechercherFilms(query, page = 1, ajouterALaSuite = false) {
    if (!resultsContainer) return;

    if (!query || query.trim().length < 2) {
        resultsContainer.innerHTML = '<p style="text-align: center; grid-column: 1 / -1;">Tapez au moins 2 lettres pour rechercher un film.</p>';
        if (nombreResultatsSpan) nombreResultatsSpan.textContent = "";
        if (loadMoreBtn) loadMoreBtn.style.display = "none";
        return;
    }

    if (!ajouterALaSuite) {
        resultsContainer.innerHTML = '<p style="text-align: center; grid-column: 1 / -1;">Recherche en cours...</p>';
    } else if (loadMoreBtn) {
        loadMoreBtn.disabled = true;
        loadMoreBtn.textContent = "Chargement...";
    }

    try {
        const url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(query)}&type=movie&page=${page}`;
        const response = await fetch(url);
        const data = await response.json();

        if (!ajouterALaSuite) {
            resultsContainer.innerHTML = "";
        }

        if (data.Response === "True" && Array.isArray(data.Search)) {
            totalResultats = parseInt(data.totalResults, 10) || 0;
            if (nombreResultatsSpan) {
                nombreResultatsSpan.textContent = `(${totalResultats})`;
            }

            data.Search.forEach((film) => {
                const poster = film.Poster && film.Poster !== "N/A" ? film.Poster : FALLBACK_POSTER;

                resultsContainer.innerHTML += `
                    <article class="movie-result-card">
                        <img src="${poster}" alt="Affiche de ${film.Title}">
                        <div class="movie-result-info">
                            <div>
                                <h3>${film.Title}</h3>
                                <p class="movie-result-year">📅 ${film.Year}</p>
                            </div>
                            <a href="movie.html?id=${film.imdbID}" class="btn-en-savoir-plus">En savoir plus</a>
                        </div>
                    </article>
                `;
            });

            const filmsAffiches = page * 10;
            if (loadMoreBtn) {
                loadMoreBtn.disabled = false;
                loadMoreBtn.textContent = "Charger plus de résultats";
                loadMoreBtn.style.display = filmsAffiches < totalResultats ? "inline-block" : "none";
            }
        } else if (!ajouterALaSuite) {
            if (nombreResultatsSpan) nombreResultatsSpan.textContent = "(0)";
            resultsContainer.innerHTML = `<p style="text-align: center; grid-column: 1 / -1;">Aucun film trouvé pour « ${query} ».</p>`;
            if (loadMoreBtn) loadMoreBtn.style.display = "none";
        }
    } catch (error) {
        console.error("Erreur lors de la recherche :", error);
        resultsContainer.innerHTML = '<p style="text-align: center; grid-column: 1 / -1;">Erreur de connexion au serveur OMDb.</p>';
        if (loadMoreBtn) {
            loadMoreBtn.disabled = false;
            loadMoreBtn.textContent = "Charger plus de résultats";
        }
    }
}
searchInput?.addEventListener("input", (event) => {
    clearTimeout(timerRecherche);
    const query = event.target.value.trim();

    timerRecherche = setTimeout(() => {
        rechercheActuelle = query;
        pageActuelle = 1;

        const nouvelleUrl = query ? `search.html?q=${encodeURIComponent(query)}` : "search.html";
        window.history.replaceState(null, "", nouvelleUrl);

        rechercherFilms(rechercheActuelle, 1, false);
    }, 300);
});


loadMoreBtn?.addEventListener("click", () => {
    pageActuelle += 1;
    rechercherFilms(rechercheActuelle, pageActuelle, true);
});

window.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const qUrl = params.get("q");

    if (qUrl) {
        rechercheActuelle = qUrl.trim();
        pageActuelle = 1;

        if (searchInput) {
            searchInput.value = rechercheActuelle;
            searchInput.focus();
        }

        rechercherFilms(rechercheActuelle, 1, false);
    }
});