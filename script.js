// Sélection des éléments
const nom = document.getElementById("nom");
const auteur = document.getElementById("auteur");
const categorie = document.getElementById("categorie");

const bouton = document.getElementById("btnAjouter");
const liste = document.getElementById("listeLivres");

// Au clic sur le bouton
bouton.addEventListener("click", function () {

    // Vérifier que les champs ne sont pas vides
    if (
        nom.value === "" ||
        auteur.value === "" ||
        categorie.value === ""
    ) {
        alert("Veuillez remplir tous les champs.");
        return;
    }

   const livre = document.createElement("li");

livre.innerHTML = `
<strong>${nom.value}</strong><br>
Auteur : ${auteur.value}<br>
Catégorie : ${categorie.value}
`;

const supprimer = document.createElement("button");
supprimer.textContent = "❌ Supprimer";

supprimer.onclick = function () {
    livre.remove();
};

livre.appendChild(document.createElement("br"));
livre.appendChild(supprimer);

liste.appendChild(livre);

    // Vider les champs
    nom.value = "";
    auteur.value = "";
    categorie.value = "";
});