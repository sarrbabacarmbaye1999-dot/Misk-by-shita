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
    { nom: "MUSQUE", prix: 3000, image: "image/MUSQUE.jpeg" }
];

const listeProduits = document.getElementById("liste-produits");
const numeroWhatsApp = "221776770888";

let panier = JSON.parse(localStorage.getItem("panierMisk")) || [];
let categorieChoisie = "Tous";

// Ajouter un parfum au panier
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

// Afficher le contenu du panier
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
                <p><strong>${article.nom}</strong></p>

                <p>
                    ${article.prix.toLocaleString("fr-FR")} FCFA l'unité
                </p>

                <div class="quantite-controle">
                    <button class="moins" data-nom="${article.nom}">−</button>

                    <span>${article.quantite}</span>

                    <button class="plus" data-nom="${article.nom}">+</button>
                </div>

                <p>${sousTotal.toLocaleString("fr-FR")} FCFA</p>
            </div>
        `;
    });

    totalElement.textContent = total.toLocaleString("fr-FR");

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

// Mettre à jour et sauvegarder le panier
function mettreAJourPanier() {
    localStorage.setItem("panierMisk", JSON.stringify(panier));

    const nombre = panier.reduce(
        (total, article) => total + article.quantite, 0
    );

    document.getElementById("nombre-panier").textContent = nombre;

    afficherPanier();
}

// Envoyer toute la commande sur WhatsApp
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
            + " - " + sousTotal.toLocaleString("fr-FR") + " FCFA\n";
    });

    message += "\nTOTAL : " + total.toLocaleString("fr-FR") + " FCFA";
    message += "\n\nMerci !";

    const lien = "https://wa.me/" + numeroWhatsApp
        + "?text=" + encodeURIComponent(message);

    window.open(lien, "_blank");
});

// Ouvrir et fermer le panier
const boutonPanier = document.getElementById("ouvrir-panier");
const zonePanier = document.getElementById("panier");

boutonPanier.addEventListener("click", function() {
    if (zonePanier.style.display === "none") {
        zonePanier.style.display = "block";
    } else {
        zonePanier.style.display = "none";
    }
});

// Filtrer les catégories
function filtrerCategorie(categorie) {
    categorieChoisie = categorie;
    appliquerFiltres();
}

// Recherche et catégories
function appliquerFiltres() {
    const recherche = document.getElementById("recherche").value.toLowerCase();

    const produitsFiltres = produits.filter(produit => {
        const nomCorrespond = produit.nom.toLowerCase().includes(recherche);
        const categorieProduit = produit.categorie || "Femme";

        const categorieCorrespond =
            categorieChoisie === "Tous" ||
            categorieProduit === categorieChoisie;

        return nomCorrespond && categorieCorrespond;
    });

    afficherProduits(produitsFiltres);
}

// Afficher les parfums
function afficherProduits(liste) {
    listeProduits.innerHTML = "";

    liste.forEach(function(produit) {
        const carte = document.createElement("div");
        carte.className = "carte-produit";

        const message = "Bonjour Misk by Shita, je souhaite commander : "
            + produit.nom
            + " au prix de "
            + produit.prix
            + " FCFA.";

        const lienWhatsApp = "https://wa.me/"
            + numeroWhatsApp
            + "?text="
            + encodeURIComponent(message);

        carte.innerHTML = `
            <img src="${produit.image}" alt="${produit.nom}">
            <h3>${produit.nom}</h3>
            <p class="prix">
                ${produit.prix.toLocaleString("fr-FR")} FCFA
            </p>
            <a href="${lienWhatsApp}" target="_blank" class="commander">
                Commander
            </a>
            <button class="ajouter-panier">
                Ajouter au panier 🛒
            </button>
        `;

        carte.querySelector(".ajouter-panier").addEventListener("click", function() {
            ajouterAuPanier(produit);
        });

        listeProduits.appendChild(carte);
    });
}

// Afficher tous les parfums au départ
afficherProduits(produits);

// Recherche
const champRecherche = document.getElementById("recherche");
champRecherche.addEventListener("input", appliquerFiltres);

// Restaurer le panier au chargement du site
mettreAJourPanier();