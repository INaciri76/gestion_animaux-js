"use strict";

import { Animal } from "./Animal.js";
//-------TEST---------
// let animal = new Animal("chat", false, "minou", "orange");
// console.log (animal);
// console.log(animal.getAfficher()); //test de l'affichage  

//RECUPERATION DES ELEMENTS HTML

let ErrorBox = document.getElementById("error-box");
let Affichage = document.getElementById("resultat-animal");
let BtnCreer = document.getElementById("creer")

//CREATION DU TABLEAU
 
let tAnimaux = [];

//event du formulaire
BtnCreer.addEventListener("click", () => {
    ErrorBox.textContent = "";
    Affichage.textContent = ""; 

    let race = document.getElementById("race").value;
    let nom = document.getElementById("nom").value;
    let vole = document.getElementById("vole_oui").checked;
    let couleur = document.getElementById("couleur").value;

    try {
        //creation de l'animal
        const animal = new Animal(race, vole, nom, couleur);

        

        //Affichage du resultat dans la div 
        Affichage.textContent = `Un animal est apparu !! ${animal.getAfficher()}`;
        //ajout dans le tableau
        tAnimaux.push(animal);
        
    } catch (Error) {
        ErrorBox.innerHTML = "Erreur : " + Error.message;
    }
});