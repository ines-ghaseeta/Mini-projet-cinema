const API_KEY = "da1b16ec";
const track = document.getElementById("track");
const dots = document.getElementById("dots");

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