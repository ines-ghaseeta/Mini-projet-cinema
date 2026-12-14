const menuPrincipalContact = document.getElementById("menu_principale");
const menuNovaPassContact = document.getElementById("Menu_NovaPass");
const pageContact = document.getElementById("Menu_Contact");
const buttonContact = document.getElementById("button_Contact");
const logoContact = document.getElementById("logo");
const summaryContact = document.getElementById("Summary");


function afficherContact(htmlContenu) {
    const pageNova = document.getElementById("Menu_NovaPass");
    if (pageNova) {
        pageNova.style.display = "none";
        pageNova.innerHTML = "";
    }

    menuPrincipalContact.style.display = "none";
    pageContact.style.display = "block";
    pageContact.innerHTML = htmlContenu;
}

function retourAccueilContact() {
    if (summaryContact) summaryContact.style.display = "";
    pageContact.style.display = "none";
    pageContact.innerHTML = "";
    menuPrincipalContact.style.display = "";
}

buttonContact?.addEventListener("click", () => {
    afficherContact(`
        <h2>Contactez-nous:</h2>
        <main class="Page_contact">
            <section class="formulaire_contact">
                <form method="get" action="#">
                    <div class="champ_form">
                        <label for="contact-nom">Nom complet :</label>
                        <input type="text" id="contact-nom" name="name" placeholder="Votre nom" required>
                    </div>
                    <div class="champ_form">
                        <label for="contact-email">Adresse e-mail :</label>
                        <input type="email" id="contact-email" name="email" placeholder="votre@email.com" required>
                    </div>
                    <div class="champ_form">
                        <label for="contact-sujet">Sujet :</label>
                        <input type="text" id="contact-sujet" name="subject" placeholder="Objet de votre message" required>
                    </div>
                    <div class="champ_form">
                        <label for="contact-message">Message :</label>
                        <textarea id="contact-message" name="message" placeholder="Écrivez votre message..." required></textarea>
                    </div>
                    <button type="submit" class="bouton_envoyer">Envoyer</button>
                </form>
            </section>

            <section class="infos_contact">
                <div class="carte_info">
                    <h3 style="color: black;">Nos Coordonnées</h3>
                    <p><strong>Adresse :</strong> Beau Bassin-Rose Hill, Île Maurice</p>
                    <p><strong>Téléphone :</strong> +230 123 4567</p>
                    <p><strong>Email :</strong> ines.ghaseeta@supinfo.com</p>
                    <p><strong>Horaires :</strong> Lun - Ven : 09h00 - 17h00</p>
                </div>

                <iframe class="carte_localisation"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14968.02587810044!2d57.573012121579715!3d-20.299999347513303!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x217c5933dc9be269%3A0xb6dc7013aacfdda7!2s%C3%8Ele%20Maurice!5e0!3m2!1sfr!2smu!4v1791403126051!5m2!1sfr!2smu">
                </iframe>
            </section>
        </main>

        <button type="button" class="button1" id="btn-retour-accueil-contact">Retour aux films</button>
    `);

    document.getElementById("btn-retour-accueil-contact")?.addEventListener("click", retourAccueilContact);
});

logoContact?.addEventListener("click", retourAccueilContact);