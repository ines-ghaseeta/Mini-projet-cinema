const traductions = {
    fr: {
        // Header
        nav_compte: "Compte",
        nav_vedette: "Vedette",
        nav_contact: "Contact",
        nav_films: "Tous les films",
        nav_comedie: "#comédie",
        nav_thriller: "#thriller",
        nav_adventure: "#Aventure",
        nav_action: "#action",
        nav_horreur: "#Horreur",
        nav_automobiles: "#automobiles",
        nav_AVenir: "À venir",

        // Summary & Titres
        translate_Le: "Le CINÉNOVA",
        translate_text1: "Bienvenue chez CineNova : le grand écran, enfin près de chez vous.",
        translate_texte2: "Né de l'envie de dynamiser notre village et les communes alentours,",
        translate_texte3: "CineNova offre aux jeunes et aux cinéphiles un accès direct aux grands films",
        translate_texte4: "sans avoir à faire de longs trajets. Dans la salle, l'ambiance est à la fois",
        translate_texte5: "moderne et conviviale : un écran immersif, un bon son et l'énergie d'un lieu pensé",
        translate_texte6: "pour vivre de vraies soirées ciné entre amis.",
        translate_titre1: '✨<span class="titres_blanc">À L\'AFFICHE </span> CETTE SEMAINE',
        translate_titre2: '✨<span class="titres_blanc">🔥 FILMS </span> TENDANCES',

        // Footer
        translate_footer1: "Le spectacle continue.",
        translate_footer2: "Restez informé des nouvelles sorties, avant-premières",
        translate_footer3: "Restez informé des nouvelles sorties, avant-premières",
        translate_footer4: " et offres exclusives qui arrivent chez CinéNova.",
        translate_footer5: "Abonnez-vous au NovaCompte",
        translate_footer6: "REJOINDRE CINÉNOVA",
        translate_footer7: "🎬 BESOIN D'AIDE ?",
        translate_footer8: "Une question ? Notre équipe est là pour vous.",
        translate_footer9: "📞 CONTACTEZ-NOUS",
        translate_footer10: "Parlons cinéma, parlons CinéNova.",
        translate_footer11: "+230 5837 478 3782",
        translate_footer12: "✉ ÉCRIVEZ-NOUS",
        translate_footer13: "Une demande ? Envoyez-nous un message.",
        translate_footer14: "Cine@Nova.mu",
        translate_footer15: "📍 RETROUVEZ-NOUS",
        translate_footer16: "Votre salle obscure, toujours à portée de main.",
        translate_footer17: "Port-Louis",
        translate_footer18: "© 2026 CINÉNOVA - Projet étudiant."
    },
    en: {
        // Header
        nav_compte: "Account",
        nav_vedette: "Featured",
        nav_contact: "Contact",
        nav_films: "All movies",
        nav_comedie: "#comedy",
        nav_thriller: "#thriller",
        nav_adventure: "#Adventure",
        nav_action: "#action",
        nav_horreur: "#Horror",
        nav_automobiles: "#cars",
        nav_AVenir: "Coming soon",

        // Summary & Titles
        translate_Le: "The CINÉNOVA",
        translate_text1: "Welcome to CineNova: the big screen, finally close to you.",
        translate_texte2: "Born from the desire to bring energy to our village and surrounding towns,",
        translate_texte3: "CineNova gives young people and movie lovers direct access to major films",
        translate_texte4: "without long trips. Inside the theater, the atmosphere is both",
        translate_texte5: "modern and welcoming: an immersive screen, great sound, and the energy of a place designed",
        translate_texte6: "for true movie nights with friends.",
        translate_titre1: '✨<span class="titres_blanc">NOW SHOWING </span> THIS WEEK',
        translate_titre2: '✨<span class="titres_blanc">🔥 TRENDING </span> MOVIES',
        buttonfilms: "All movies",
        buttonAVenir: "Coming soon",

        // Footer
        translate_footer1: "The show goes on.",
        translate_footer2: "Stay updated on new releases, premieres",
        translate_footer3: "Stay updated on new releases, premieres",
        translate_footer4: " and exclusive offers coming to CinéNova.",
        translate_footer5: "Subscribe to NovaCompte",
        translate_footer6: "JOIN CINÉNOVA",
        translate_footer7: "🎬 NEED HELP?",
        translate_footer8: "Have a question? Our team is here for you.",
        translate_footer9: "📞 CONTACT US",
        translate_footer10: "Let's talk cinema, let's talk CinéNova.",
        translate_footer11: "+230 5837 478 3782",
        translate_footer12: "✉ WRITE TO US",
        translate_footer13: "Have a request? Send us a message.",
        translate_footer14: "Cine@Nova.mu",
        translate_footer15: "📍 FIND US",
        translate_footer16: "Your cinema, always within reach.",
        translate_footer17: "Port-Louis",
        translate_footer18: "© 2026 CINÉNOVA - Student project."
    }
};


const clesAvecHTML = ["translate_titre1", "translate_titre2"];

const buttonLangue = document.getElementById("button_langue");
const texteBoutonLangue = buttonLangue ? buttonLangue.querySelector("span:last-child") : null;

let langueActuelle = localStorage.getItem("cinenova_lang") || "fr";

function appliquerLangue(langue) {
    const elements = document.querySelectorAll("[data-i18n]");

    elements.forEach(function (el) {
        const cle = el.getAttribute("data-i18n");
        const valeur = traductions[langue] && traductions[langue][cle];

        if (valeur !== undefined) {
            if (clesAvecHTML.includes(cle)) {
                el.innerHTML = valeur;
            } else {
                el.textContent = valeur;
            }
        }
    });

    // pour changer le button en fr ou eng
    if (texteBoutonLangue) {
        texteBoutonLangue.textContent = langue === "fr" ? "Eng" : "Fr";
    }

    document.documentElement.lang = langue;
    localStorage.setItem("cinenova_lang", langue);
    langueActuelle = langue;
}


appliquerLangue(langueActuelle);

// Bascule FR <-> EN au clic
buttonLangue?.addEventListener("click", function () {
    const nouvelleLangue = langueActuelle === "fr" ? "en" : "fr";
    appliquerLangue(nouvelleLangue);
});