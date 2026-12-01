const produits = [
    { nom: "VANILLA VOYAGE", prix: 25000, image: "image/VANILLA VOYAGE.jpeg" },
    { nom: "VICTORIA'S SECRET", prix: 10000, image: "image/VICTORIA'S SECRET.jpeg" },
    { nom: "VANILLA AURA", prix: 25000, image: "image/VANILLA AURA.jpeg" },
    { nom: "CANNES NOVA", prix: 4000, image: "image/CANNES NOVA.jpeg" },
    { nom: "COCO CHANEL", prix: 20000, image: "image/COCO CHANEL.jpeg" },
    { nom: "HUILE PARFUMEE", prix: 1500, image: "image/HUILE PARFUMEE.jpeg" },
    { nom: "INTENSELY", prix: 20000, image: "image/INTENSELY.jpeg" },
    { nom: "KAY ALI", prix: 20000, image: "image/KAY ALI.jpeg" },
    { nom: "KHAMRAH QAHWA", prix: 23000, image: "image/KHAMRAH QAHWA.jpeg" },
    { nom: "LIBRE 10 ml", prix: 12000, image: "image/LIBRE.jpeg" },
    { nom: "LIBRE 20 ml", prix: 22000, image: "image/LIBRE.jpeg" },
    { nom: "MARSHMALLOW", prix: 10000, image: "image/MARSHMALLOW.jpeg" },
    { nom: "MUSUF WARDI", prix: 10000, image: "image/MUSUF WARDI.jpeg" },
    { nom: "MY WAY", prix: 20000, image: "image/MY WAY.jpeg" },
    { nom: "OPHYLIA", prix: 22000, image: "image/OPHYLIA.jpeg" },
    { nom: "SOL JANEIRO", prix: 2000, image: "image/SOL JANEIRO.jpeg" },
    { nom: "MUSQUE", prix: 3000, image: "image/MUSQUE.jpeg" },
    { nom: "ROSE MUSK", prix: 5000, image: "image/ROSE MUSK.jpeg" },
    { nom: "NAXOS", prix: 5000, image: "image/NAXOS.jpeg" },
    { nom: "AL'SPORT", prix: 5000, image: "image/AL'SPORT.jpeg" },
    { nom: "ANGEL'S SHARE", prix: 5000, image: "image/ANGEL'S SHARE.jpeg" },
    { nom: "ARMANI STRONG", prix: 5000, image: "image/ARMANI STRONG.jpeg" },
    { nom: "BAD BOY", prix: 5000, image: "image/BAD BOY.jpeg" },
    { nom: "BARBERRY HER", prix: 5000, image: "image/BARBERRY HER.jpeg" },
    { nom: "BLACK OPIUM", prix: 5000, image: "image/BLACK OPIUM.jpeg" },
    { nom: "BLUE", prix: 5000, image: "image/BLUE.jpeg" },
    { nom: "BOTTLED", prix: 5000, image: "image/BOTTLED.jpeg" },
    { nom: "CARROLINE HERRERA", prix: 5000, image: "image/CARROLINE HERRERA.jpeg" },
    { nom: "DEAR BODY", prix: 5000, image: "image/DEAR BODY.jpeg" },
    { nom: "ERBA PURE", prix: 5000, image: "image/ERBA PURE.jpeg" },
    { nom: "EROS MEN", prix: 5000, image: "image/EROS MEN.jpeg" },
    { nom: "GANYMEDE", prix: 5000, image: "image/GANYMEDE.jpeg" },
    { nom: "GOOD GIRL", prix: 5000, image: "image/GOOD GIRL.jpeg" },
    { nom: "HEROS", prix: 5000, image: "image/HEROS.jpeg" },
    { nom: "HYPNOTIC POISON", prix: 5000, image: "image/HYPNOTIC POISON.jpeg" },
    { nom: "LE MALE ELEXIR", prix: 5000, image: "image/LE MALE ELEXIR.jpeg" },
    { nom: "MIRACLES", prix: 5000, image: "image/MIRACLES.jpeg" },
    { nom: "MISS DIOR CHERRY", prix: 5000, image: "image/MISS DIOR CHERRY.jpeg" },
    { nom: "SAUVAGE ELIXIR", prix: 5000, image: "image/SAUVAGE ELIXIR.jpeg" },
    { nom: "SKANDAL HOMME", prix: 5000, image: "image/SKANDAL HOMME.jpeg" },
    { nom: "SPICE BOMB EXTREM", prix: 5000, image: "image/SPICE BOMB EXTREM.jpeg" },
    { nom: "STRONGER INTENSE", prix: 5000, image: "image/STRONGER INTENSE.jpeg" },
    { nom: "STRONGER", prix: 5000, image: "image/STRONGER.jpeg" },
    { nom: "TT-KIRKE", prix: 5000, image: "image/TT-KIRKE.jpeg" },
    { nom: "YUSUF", prix: 5000, image: "image/YUSUF.jpeg" },
    { nom: "YVES LIBRE", prix: 5000, image: "image/YVES LIBRE.jpeg" },
    { nom: "YVES LIBRE W-180", prix: 5000, image: "image/YVES LIBRE W-180.jpeg" },
    { nom: "LOGO", image: "image/LOGO.jpeg" }

];

const listeProduits = document.getElementById("liste-produits");
const numeroWhatsApp = "221776770888";

let panier = [];

try {
    panier = JSON.parse(localStorage.getItem("panierMisk")) || [];
} catch (erreur) {
    panier = [];
}

let categorieChoisie = "Tous";

// FORMATER LES PRIX
function formaterPrix(prix) {
    return prix.toLocaleString("fr-FR");
}

// AJOUTER UN PARFUM AU PANIER
function ajouterAuPanier(produit) {
    const articleExistant = panier.find(
        article => article.nom === produit.nom
    );

    if (articleExistant) {
        articleExistant.quantite++;
    } else {
        panier.push({
            ...produit,
            quantite: 1
        });
    }

    mettreAJourPanier();
}

// AFFICHER LE PANIER
function afficherPanier() {
    const zoneArticles = document.getElementById("articles-panier");
    const totalElement = document.getElementById("total-panier");

    zoneArticles.innerHTML = "";

    let total = 0;

    panier.forEach(function(article) {
        const sousTotal = article.prix * article.quantite;

        total += sousTotal;

        zoneArticles.innerHTML += `
            <div class="article-panier">
                <p>
                    <strong>${article.nom}</strong>
                </p>

                <p>
                    ${formaterPrix(article.prix)} FCFA l'unité
                </p>

                <div class="quantite-controle">
                    <button class="moins" data-nom="${article.nom}">
                        −
                    </button>

                    <span>${article.quantite}</span>

                    <button class="plus" data-nom="${article.nom}">
                        +
                    </button>
                </div>

                <p>
                    ${formaterPrix(sousTotal)} FCFA
                </p>
            </div>
        `;
    });

    totalElement.textContent = formaterPrix(total);

    // AUGMENTER LA QUANTITE
    document.querySelectorAll(".plus").forEach(function(bouton) {
        bouton.addEventListener("click", function() {
            const article = panier.find(
                a => a.nom === bouton.dataset.nom
            );

            if (article) {
                article.quantite++;
                mettreAJourPanier();
            }
        });
    });

    // DIMINUER LA QUANTITE
    document.querySelectorAll(".moins").forEach(function(bouton) {
        bouton.addEventListener("click", function() {
            const article = panier.find(
                a => a.nom === bouton.dataset.nom
            );

            if (article) {
                if (article.quantite > 1) {
                    article.quantite--;
                } else {
                    panier = panier.filter(
                        a => a.nom !== bouton.dataset.nom
                    );
                }

                mettreAJourPanier();
            }
        });
    });
}

// METTRE A JOUR LE PANIER
function mettreAJourPanier() {
    localStorage.setItem("panierMisk", JSON.stringify(panier));

    const nombre = panier.reduce(
        (total, article) => total + article.quantite,
        0
    );

    document.getElementById("nombre-panier").textContent = nombre;

    afficherPanier();
}

// COMMANDER LE PANIER SUR WHATSAPP
document.getElementById("commander-panier").addEventListener("click", function() {

    if (panier.length === 0) {
        alert("Votre panier est vide !");
        return;
    }

    let message = "Bonjour Misk by Shita, je souhaite commander :\n\n";

    let total = 0;

    panier.forEach(function(article) {
        const sousTotal = article.prix * article.quantite;

        total += sousTotal;

        message += article.nom
            + " - Quantité : " + article.quantite
            + " - " + formaterPrix(sousTotal) + " FCFA\n";
    });

    message += "\nTOTAL : " + formaterPrix(total) + " FCFA";
    message += "\n\nMerci !";

    const lien = "https://wa.me/" + numeroWhatsApp
        + "?text=" + encodeURIComponent(message);

    window.open(lien, "_blank");
});

// OUVRIR ET FERMER LE PANIER
const boutonPanier = document.getElementById("ouvrir-panier");
const zonePanier = document.getElementById("panier");

boutonPanier.addEventListener("click", function() {
    if (zonePanier.style.display === "none") {
        zonePanier.style.display = "block";
    } else {
        zonePanier.style.display = "none";
    }
});

// FILTRER LES CATEGORIES
function filtrerCategorie(categorie) {
    categorieChoisie = categorie;
    appliquerFiltres();
}

// RECHERCHE ET CATEGORIES
function appliquerFiltres() {
    const recherche = document.getElementById("recherche")
        .value.toLowerCase();

    const produitsFiltres = produits.filter(function(produit) {
        const nomCorrespond = produit.nom
            .toLowerCase()
            .includes(recherche);

        const categorieProduit = produit.categorie || "Femme";

        const categorieCorrespond =
            categorieChoisie === "Tous" ||
            categorieProduit === categorieChoisie;

        return nomCorrespond && categorieCorrespond;
    });

    afficherProduits(produitsFiltres);
}

// AFFICHER LES PARFUMS
function afficherProduits(liste) {
    listeProduits.innerHTML = "";

    liste.forEach(function(produit) {
        const carte = document.createElement("div");

        carte.className = "carte-produit";

        const message = "Bonjour Misk by Shita, je souhaite commander : "
            + produit.nom
            + " au prix de "
            + formaterPrix(produit.prix)
            + " FCFA.";

        const lienWhatsApp = "https://wa.me/"
            + numeroWhatsApp
            + "?text="
            + encodeURIComponent(message);

        carte.innerHTML = `
            <img src="${produit.image}" alt="${produit.nom}">

            <h3>${produit.nom}</h3>

            <p class="prix">
                ${formaterPrix(produit.prix)} FCFA
            </p>

            <a href="${lienWhatsApp}"
               target="_blank"
               rel="noopener noreferrer"
               class="commander">
                Commander
            </a>

            <button class="ajouter-panier">
                Ajouter au panier 🛒
            </button>
        `;

        carte.querySelector(".ajouter-panier")
            .addEventListener("click", function() {
                ajouterAuPanier(produit);
            });

        listeProduits.appendChild(carte);
    });
}

// AFFICHER TOUS LES PARFUMS AU DEPART
afficherProduits(produits);

// RECHERCHE
const champRecherche = document.getElementById("recherche");

champRecherche.addEventListener("input", appliquerFiltres);

// RESTAURER LE PANIER AU CHARGEMENT
mettreAJourPanier();