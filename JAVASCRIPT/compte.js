const buttonCompte = document.getElementById("button_Compte");

function compte() {
    if (document.getElementById("pop_up")) return; // empêche d'ouvrir plusieurs fois le pop-up

    const popUp = document.createElement("div");
    popUp.id = "pop_up";
    popUp.className = "pop_upClass";

    popUp.innerHTML = `
        <div class="popup-compte-card">
            <button type="button" id="fermer-popup-compte" class="popup-close" aria-label="Fermer">✕</button>

            <div class="popup-compte-header">
                <div class="popup-avatar">👤</div>
                <h2>Mon compte</h2>
                <span class="badge-novapass">🎟️ Novapass pro</span>
            </div>

            <div class="popup-compte-infos">
                <div class="info-ligne">
                    <span class="info-label">Nom d'utilisateur</span>
                    <span class="info-valeur">Thalion</span>
                </div>

                <div class="info-ligne">
                    <span class="info-label">Adresse e-mail</span>
                    <span class="info-valeur">thalionhehe@gmail.com</span>
                </div>

                <div class="info-ligne">
                    <span class="info-label">Numéro</span>
                    <span class="info-valeur">+230 7467822274</span>
                </div>

                <div class="info-ligne">
                    <span class="info-label">Abonnement NovaPass</span>
                    <span class="info-valeur abonnement-actif">Novapass pro</span>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(popUp);

    function closedPopup() {
        popUp.remove();
        document.removeEventListener("keydown", Escape);
    }

    function Escape(event) {
        if (event.key === "Escape") {
            closedPopup();
        }
    }

    const boutonFermer = popUp.querySelector("#fermer-popup-compte");
    boutonFermer?.addEventListener("click", closedPopup);

    popUp.addEventListener("click", function (event) {
        if (event.target === popUp) {
            closedPopup();
        }
    });

    document.addEventListener("keydown", Escape);
}

buttonCompte?.addEventListener("click", compte);