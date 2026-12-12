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
    if (texte.lenght < 2){
        clearTimeout(timer)
        
        return 
    }
    else{

    }

    })