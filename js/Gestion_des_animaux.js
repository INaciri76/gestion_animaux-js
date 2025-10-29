"use strict";

import { Animal } from "./Animal.js";

// Récupération des éléments HTML
const ErrorBox = document.getElementById("error-box");
const Affichage = document.getElementById("resultat-animal");
const BtnCreer = document.getElementById("creer");


// Gestion du clic sur le bouton "Créer"
BtnCreer.addEventListener("click", () => {
    ErrorBox.textContent = ""; // On vide les erreurs précédentes

    const race = document.getElementById("race").value;
    const nom = document.getElementById("nom").value;
    const vole = document.getElementById("vole_oui").checked;
    const couleur = document.getElementById("couleur").value;

    try {
        // Création de l’animal
        const animal = new Animal(race, vole, nom, couleur);

        // Affichage dans la div "resultat-animal"
        const pResultat = document.createElement("p");
        pResultat.textContent = `Un animal est apparu !! ${animal.getAfficher()}`;
        Affichage.appendChild(pResultat);

        // Sauvegarde dans le localStorage
        let animalJSON = {"nom":nom, "race":race, "vole":vole, "couleur":couleur};
        let animalString = JSON.stringify(animalJSON);
        localStorage.setItem("animal", animalString);
        
        //-------------------------TESTS AFFICHAGE DANS CONSOLE + STOCKAGE DANS LOCAL-----------------------------------
        // console.log("Tableau avant :", JSON.parse(localStorage.getItem("listeAnimaux")));
        // console.log("Tableau après : " , animal);
        
    } catch (error) {
        ErrorBox.textContent = "Erreur : " + error.message;
    }
});