const recherche = document.getElementById("rechercher");
const message = document.getElementById("message");
const resultat = document.getElementById("resultat");
const bouton = document.getElementById("bouton");
const API_KEY = "da1b16ec";

let rechercheActuelle = "";
let pageActuelle = 1;
let totalResultats = 0;
let timer = null;

recherche.addEventListener("input", () =>{ 
    const texte = recherche.value.trim();
    if (texte.length < 2){
        clearTimeout(timer)
        resultat.innerHTML = ""
        bouton.style.display = "none"
        message.textContent = "Taper au moin 2 caractères"
        return 
    }

    else{
        clearTimeout(timer)
        timer = setTimeout(() =>{
        rechercheActuelle = texte
        pageActuelle = 1
        totalResultats = 0
        rechercherFilms(rechercheActuelle, pageActuelle,false)
        }, 300)
    }
})

async function rechercherFilms(terme, page, ajouter) {
    const url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(terme)}&page=${page}`
    try{
        const reponse = await fetch(url)
        const data = await reponse.json()
        if (data.Response == "True"){
            totalResultats = Number(data.totalResults);
            message.textContent = `${totalResultats} résultats trouvés`
            afficherFilms(data.Search, ajouter)
            if(resultat.children.length < totalResultats){
                bouton.style.display = "block"
            }
            else{
                bouton.style.display = "none"
            }
        }
        else{
            if(data.Response === "False"){
                message.textContent = "Aucun résultats"
                if(!ajouter){
                    resultat.innerHTML = ""
                    bouton.style.display = "none"
                }
            }
            else{
                message.textContent = "Erreur"
            }
        }
    }
    catch(Erreur){
        message.textContent = "Erreur de connection"
        bouton.style.display = "none"
    }
    
}

 function afficherFilms(films, ajouter){
    if(!ajouter){
        resultat.innerHTML = ""
    }

    films.forEach((film) => {
        const carte = document.createElement("div")
        carte.classList.add("carte-film");

        const affiche = film.Poster !== "N/A"
            ? `<img src="${film.Poster}" alt="${film.Title}">`
            : `<p> Pas d'affiche</p>`

        carte.innerHTML = `
        ${affiche}
        <h3>${film.Title}</h3>
        <p>${film.Year}</p>`;

        resultat.appendChild(carte);
    });
}
bouton.addEventListener("click", () =>{
    pageActuelle++
    rechercherFilms(rechercheActuelle, pageActuelle, true)
    
})