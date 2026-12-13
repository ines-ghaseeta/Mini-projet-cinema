const pageprincipale = document.getElementById("menu_principale");
const pageNovaPass = document.getElementById("Menu_NovaPass");
const buttonNova = document.getElementById("button_NovaPass");
const logoAccueil = document.getElementById("logo");
const summaryAccueil = document.getElementById("Summary");


function afficherSection(htmlContenu) {
    const pageContact = document.getElementById("Menu_Contact");
    if (pageContact) {
        pageContact.style.display = "none";
        pageContact.innerHTML = "";
    }

    pageprincipale.style.display = "none";
    pageNovaPass.style.display = "block";
    pageNovaPass.innerHTML = htmlContenu;
}

function retourAccueil() {
    if (summaryAccueil) summaryAccueil.style.display = "";

    pageNovaPass.style.display = "none";
    pageNovaPass.innerHTML = "";

    const pageContact = document.getElementById("Menu_Contact");
    if (pageContact) {
        pageContact.style.display = "none";
        pageContact.innerHTML = "";
    }

    pageprincipale.style.display = "";
}

buttonNova?.addEventListener("click", () =>{
    afficherSection(`
        <h2 id = "titres" style="font-size: 2.4rem; color: #E10600;">🎟️ Abonnement NovaPass</h2>
        <p id="titres" style="font-size: 1.6rem; color: #E10600;">Choisissez la formule idéale pour vos soirées ciné au CinéNova.</p>
                <div id="pass">
            <article class="NovaCard">
                <div>
                    <h3 style="color: #E10600;">Le Nova classique</h3>
                    <p>€7.99 / mois</p>
                </div>

                <ul class="NovaBenefits">
                    <li> Réduction sur le prix de tous vos tickets</li>
                    <li> Réservation en ligne prioritaire</li>
                    <li> Accès aux séances du week-end</li>
                </ul>
                <br>
                <button class="buttonpass">Choisir Classique</button>
            </article>

            <article class="NovaCard">
                <div>
                    <h3 style="color: #FFD700;">Le Nova Pro</h3>
                    <p>€9.99 / mois</p>
                </div>

                <ul class="NovaBenefits">
                    <li> Réduction maximale sur tous vos tickets</li>
                    <li> <strong>-50 % sur nos popcorns</strong> & boissons</li>
                    <li> Accès aux avant-premières exclusives</li>
                    <li> 1 place offerte pour un proche chaque mois</li>
                    
                </ul>
                <button class="buttonpass">Devenir Nova Pro</button>
            
            </article>
        </div>


        <button type="button" class="button1" id="btn-retour-accueil">Retour aux films</button>
        `)

        document.getElementById("btn-retour-accueil")?.addEventListener("click", retourAccueil);

});

logoAccueil?.addEventListener("click", retourAccueil);