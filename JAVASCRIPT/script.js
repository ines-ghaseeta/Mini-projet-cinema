//Pour changer de themes de films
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


const homeSearchInput = document.querySelector('#searchBar input[type="search"]');
if (homeSearchInput){
    homeSearchInput.addEventListener('input', (event)=>{
        const query = event.target.value.trim();
        if (query.length >= 1) {
            window.location.href = `search.html?q=${encodeURIComponent(query)}`;
        }
    })
}




const API_KEY = "da1b16ec";
const track = document.getElementById("track");
const dots = document.getElementById("dots");


//ceci est pour les films de la semaine.
const IDS_FILMS_TENDANCES = [
    "tt0418279",  // Transformers
    "tt2015381",  // Guardians of the Galaxy
    "tt15239678", // Dune: Part Two
    "tt0111161",  // The Shawshank Redemption
    "tt0468569"   // The Dark Knight
];


//pour recuperer le films
async function recupererFilm(imdbID) {
    try {
        const url = `https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}`;
        const response = await fetch(url);
        const data = await response.json();

        if (data.Response === "False") {
            console.warn(`Film non trouvé (${imdbID}) : ${data.Error}`);
            return null;
        }
        return data;
    } catch (error) {
        console.error("Erreur lors de la récupération du film :", error);
        return null;
    }
}


//creation des poste des films et des petit points enbas chaque films
function construireSliderFilms(films) {
    track.innerHTML = "";
    dots.innerHTML = "";

    films.forEach((film, index) => {
        const posterUrl = film.Poster !== "N/A" ? film.Poster : "../img/logo-titre.png";

        // Carte du film avec lien vers movie.html
        track.innerHTML += `
            <article class="card" data-index="${index}">
                <a href="movie.html?id=${film.imdbID}" class="card-link">
                    <img src="${posterUrl}" alt="Affiche de ${film.Title}">
                    <div class="card-info">
                        <h3>${film.Title}</h3>
                        <p class="card-year">${film.Year}</p>
                    </div>
                </a>
            </article>
        `;




        // Point indicateur correspondant, a re CHECKER !!!!!
        dots.innerHTML += `
            <button type="button" class="dot ${index === 0 ? "active" : ""}" data-index="${index}" aria-label="Aller au film ${index + 1}"></button>
        `;
    });
}


//pour faire les posters films slides automatiquement
function activeslide(){
    const poster = Array.from(document.querySelectorAll("#track .card"))
    const dotElements = Array.from(document.querySelectorAll("#dots .dot"))
    const previousButton = document.getElementById("previous_movie")
    const nextButton = document.getElementById("next_movie")
    const slidder = document.querySelector(".slider-3d-wrapper")

    if (poster.length === 0) return;

    let Index = 0;
    let timer = null;
    const autoTimer = 2500;

    function autoslider(){

        const total = poster.length;

        poster.forEach((carte,i) =>{
            let distanceCentre = i - Index; //si elle est a zero sa veut dire qu'ellle est au centre si negative alor a gauche et positive a droit
            if (distanceCentre > total/2)distanceCentre -=total;
            if (distanceCentre < -total/2) distanceCentre +=total;

            const distanceAbsolue = Math.abs(distanceCentre)

            if (distanceAbsolue > 2){
                carte.style.opacity = "0"; 
                carte.style.pointerEvents = "none"; //pour desactiver les clics sur ce poster car il est a ariere plan et pas le main(middle post)
                carte.style.transform = `translateX(${distanceCentre * 190}px) scale(0.65)`;  // pour pousser le poster plus loin et reduire sa taille
                carte.style.zIndex = "1"; //pour remttre le poster au debut (a gauche completement)
            }
            else{
                const translateX = distanceCentre * 185;
                let scale;
                let opacity;

                if (distanceCentre === 0) { //si le poster est au milieu on agrandi et sont devien plus clair viseulement
                    scale = 1.1; 
                    opacity = 1;
                } else {
                    scale = 1 - distanceAbsolue * 0.16;
                    opacity = Math.max(1 - distanceAbsolue * 0.3, 0.25);
                }

                carte.style.opacity = String(Math.max(opacity, 0.25));
                carte.style.pointerEvents = "auto";
                carte.style.transform = `translateX(${translateX}px) scale(${scale})`;
                carte.style.zIndex = String(10 - distanceAbsolue);
            }
            

        });

        dotElements.forEach((dot, i) => {
            dot.classList.toggle("active", i === Index);
        });

    }

    function boucleInfini(index){
        const total = poster.length;
        Index = (index+total) % total;
        autoslider()
    }

    function Suivant(){
        boucleInfini(Index + 1)
    }

    function precedente(){
        boucleInfini(Index-1)
    }

    function demarrerAuto() {
        arreterAuto();
        timer = setInterval(Suivant, autoTimer);
    }

    function arreterAuto() {
        if (timer) {
            clearInterval(timer);
            timer = null;
        }
    }

    nextButton.addEventListener("click", () =>{
        Suivant();
        demarrerAuto();

    });

    previousButton.addEventListener("click", () =>{
        precedente()
        demarrerAuto()
    });


    dotElements.forEach((dot,i) =>{
        dot.addEventListener("click", () =>{
            boucleInfini(i);
            demarrerAuto();
        });
    });


    if (slidder) {
        slidder.addEventListener("mouseenter", arreterAuto);
        slidder.addEventListener("mouseleave", demarrerAuto);
    }

    autoslider();
    demarrerAuto();
}

async function initialiserFilms() {
    const filmsCharges = [];

    for (const id of IDS_FILMS_TENDANCES) {
        const film = await recupererFilm(id);
        if (film) {
            filmsCharges.push(film);
        }
    }

    construireSliderFilms(filmsCharges);
    activeslide();
}

initialiserFilms();



//ceci sont pour les films en tendances
const IDS_FILMS_TENDANCES_Grille = [
    "tt0816692",  // Interstellar
    "tt9362722",  // Spider-man : Across thr spider-Verse
    "tt4154796",  // Avengers : endgame
    "tt4495098",  // Gran Turismo
    "tt6166392",  // Wonka
    "tt2953050",  // Encanto
    "tt7286456",  // Joker
    "tt1745960",  // Top Gun: Maverick
    "tt1630029",  // Avatar: The Way of Water
];

const sectionTendance = document.getElementById("films-tendances");
function construireGrilleTendance(films){
    sectionTendance.innerHTML = "";

    films.forEach((film) =>{
        const posterUrl = film.Poster !== "N/A" ? film.Poster : "../img/logo-titre.png"
            sectionTendance.innerHTML += `
            <article class="card-tendance">
                <a href="movie.html?id=${film.imdbID}" class="cardtendance-link">
                    <img src="${posterUrl}" alt="Affiche de ${film.Title}">
                    <div class="cardtendance-info">
                        <h3>${film.Title}</h3>
                        <p class="cardtendance-year">${film.Year}</p>
                    </div>
                </a>
            </article>
        `;
         
    })
}

async function initialiserTendance() {
    const tableau = [];
    for (const id of IDS_FILMS_TENDANCES_Grille){
    const filmCharge = await recupererFilm(id);
    if (filmCharge !== null){
        tableau.push(filmCharge);
    }
    
    }

    construireGrilleTendance(tableau)
    
}

initialiserTendance()



//ceci sont tous les films 
const IDS_TOUS_les_FILMS = [
    "tt0418279",  // Transformers
    "tt2015381",  // Guardians of the Galaxy
    "tt15239678", // Dune: Part Two
    "tt0111161",  // The Shawshank Redemption
    "tt0468569",   // The Dark Knight
    "tt0816692", // Interstellar
    "tt9362722", // Spider-Man: Across the Spider-Verse
    "tt4154796", // Avengers: Endgame
    "tt4495098", // Gran Turismo
    "tt6166392", // Wonka
    "tt2953050", // Encanto
    "tt7286456", // Joker
    "tt1745960", // Top Gun: Maverick
    "tt1630029", // Avatar: The Way of Water
];

//ceci sont les films a venir
const IDS_Films_A_VENIR = [
    "tt18412256", // Alien: Romulus
    "tt29623480",  // The Wild Robot
    "tt22022452",  //Inside Out 2
    "tt4772188", //flow
    "tt21823606" //A Real Pain
];

async function chargerNouveauGrid(listeId) {
    sectionTendance.innerHTML = ""; //pour effacer tous les films display
    const tableau= [];

    for (const id of listeId){
            const filmCharge = await recupererFilm(id);
            if (filmCharge !== null){
                tableau.push(filmCharge);
            }
    }
    construireGrilleTendance(tableau);
}

// Au chargement :
chargerNouveauGrid(IDS_TOUS_les_FILMS);

// Sur les boutons :
document.getElementById("btn-tous-films")?.addEventListener("click", () => {
    chargerNouveauGrid(IDS_TOUS_les_FILMS);
});

document.getElementById("btn-a-venir")?.addEventListener("click", () => {
    chargerNouveauGrid(IDS_Films_A_VENIR);
});



//pour changer de buttons quand on click sur un button E.g( si on click sur tous les films, ce button va devenir films tendances) et le texte aussi
const NouveauTitre = document.querySelector("#titre1 h2")
const ButtonTousLesFilms = document.getElementById("btn-tous-films");
const buttonAVenir = document.getElementById("btn-a-venir");
const buttonVedette = document.getElementById("buttonVedette"); 
const Summarytext = document.getElementById("Summary");
const TousLesFilms = document.getElementById("Tous_les_films");
const AVenir = document.getElementById("A_Venir");


const TITRE_TENDANCES = '✨<span class="titres_blanc">🔥 FILMS </span> TENDANCES';
const TITRE_TOUS_FILMS = '🎬<span class="titres_blanc"> TOUS LES </span> FILMS';
const TITRE_A_VENIR = '🍿<span class="titres_blanc"> FILMS </span> À VENIR';

function changerButton(button,texteActuelle,texteretour,listeActive,listeAVenir, NewTitre){
    if (button.textContent === texteretour) {
        button.textContent = texteActuelle;
        if (NouveauTitre) NouveauTitre.innerHTML = TITRE_TENDANCES;
        chargerNouveauGrid(listeAVenir);
    } else {
        // Sinon, on affiche la liste demandée et le bouton propose de revenir aux tendances
        button.textContent = texteretour;
        if (NouveauTitre) NouveauTitre.innerHTML = NewTitre
        chargerNouveauGrid(listeActive);
    }
}

ButtonTousLesFilms?.addEventListener("click", () =>{
    if (buttonAVenir) buttonAVenir.textContent = "À venir";
    changerButton(ButtonTousLesFilms,"Tous les films", "Films tendances", IDS_TOUS_les_FILMS, IDS_FILMS_TENDANCES_Grille,TITRE_TOUS_FILMS);
});

buttonAVenir?.addEventListener("click", () =>{
    if (ButtonTousLesFilms) ButtonTousLesFilms.textContent= "Tous les films";
    changerButton(buttonAVenir,"À venir", "Films tendances", IDS_Films_A_VENIR, IDS_FILMS_TENDANCES_Grille,TITRE_A_VENIR);
});

buttonVedette?.addEventListener("click", () => {
    if (typeof retourAccueil === "function") retourAccueil();
    if (Summarytext) Summarytext.style.display = "none";

    if (ButtonTousLesFilms) ButtonTousLesFilms.textContent = "Tous les films";
    if (buttonAVenir) buttonAVenir.textContent = "À venir";
    if (NouveauTitre) NouveauTitre.innerHTML = TITRE_TENDANCES;
    chargerNouveauGrid(IDS_FILMS_TENDANCES_Grille);
});


TousLesFilms?.addEventListener("click", () => {
    if (typeof retourAccueil === "function") retourAccueil();
    if (Summarytext) Summarytext.style.display = "none";

    if (ButtonTousLesFilms) ButtonTousLesFilms.textContent = "Tous les films";
    if (buttonAVenir) buttonAVenir.textContent = "À venir";
    if (NouveauTitre) NouveauTitre.innerHTML = TITRE_TOUS_FILMS;
    chargerNouveauGrid(IDS_TOUS_les_FILMS);
});

AVenir?.addEventListener("click", () => {
    if (typeof retourAccueil === "function") retourAccueil();
    if (Summarytext) Summarytext.style.display = "none";

    if (ButtonTousLesFilms) ButtonTousLesFilms.textContent = "Tous les films";
    if (buttonAVenir) buttonAVenir.textContent = "À venir";
    if (NouveauTitre) NouveauTitre.innerHTML = TITRE_A_VENIR;
    chargerNouveauGrid(IDS_Films_A_VENIR);
});

const FILMS_PAR_CATEGORIE = {
    all: IDS_TOUS_les_FILMS,
    Comedy: ['tt1119646', 'tt0371746', 'tt2278388', 'tt0107048', 'tt0829482', 'tt1489889'],
    Thriller: ['tt1375666', 'tt1130884', 'tt6751668', 'tt0114369', 'tt2267998', 'tt0482571'],
    Adventure: ['tt0816692', 'tt3521164', 'tt0120737', 'tt0325980', 'tt0082971', 'tt2488496'],
    Action: ['tt0468569', 'tt4154796', 'tt2911666', 'tt1745960', 'tt0133093', 'tt1392190'],
    Horror: ['tt1457767', 'tt5052448', 'tt1396484', 'tt0081505', 'tt7784604', 'tt0078748'],
    Cars: ['tt0317219', 'tt0232500', 'tt1979320', 'tt1950186', 'tt3890160', 'tt0463985'],
    upcoming: IDS_Films_A_VENIR
};
const TITRES_CATEGORIES = {
    all: TITRE_TOUS_FILMS,
    Comedy: '😂<span class="titres_blanc"> FILMS </span> COMÉDIE',
    Thriller: '🕵️<span class="titres_blanc"> FILMS </span> THRILLER',
    Adventure: '🧭<span class="titres_blanc"> FILMS </span> AVENTURE',
    Action: '💥<span class="titres_blanc"> FILMS </span> ACTION',
    Horror: '👻<span class="titres_blanc"> FILMS </span> HORREUR',
    Cars: '🏎️<span class="titres_blanc"> FILMS </span> AUTOMOBILES',
    upcoming: TITRE_A_VENIR

}

function afficherCategorie(categorie) {
    const listeIds = FILMS_PAR_CATEGORIE[categorie] || IDS_TOUS_les_FILMS;

    if (typeof retourAccueil === "function") retourAccueil();
    if (Summarytext) Summarytext.style.display = "none";

    if (ButtonTousLesFilms) ButtonTousLesFilms.textContent = "Tous les films";
    if (buttonAVenir) buttonAVenir.textContent = "À venir";
    if (NouveauTitre) NouveauTitre.innerHTML = TITRES_CATEGORIES[categorie] || TITRE_TOUS_FILMS;

    chargerNouveauGrid(listeIds);
}

// Clic sur les catégories de la barre #downgrid (Comédie, Thriller, Action, etc.)
document.querySelectorAll('#downgrid a[data-category]').forEach((lien) => {
    lien.addEventListener('click', (event) => {
        event.preventDefault();
        const cat = lien.getAttribute('data-category');
        afficherCategorie(cat);
    });
});

// Si on arrive depuis movie.html ou search.html avec ?cat=... dans l'URL
const paramsUrl = new URLSearchParams(window.location.search);
const catDansUrl = paramsUrl.get('cat');
if (catDansUrl) {
    afficherCategorie(catDansUrl);
}