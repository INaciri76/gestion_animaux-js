"use strict";

export class Animal {
    //Atributs d'instance privés 
    #race;
    #vole;
    #nom;
    #couleur;

    //configuration du constructeur
    constructor(race, vole = false, nom, couleur){
        this.setRace(race);
        this.setVole(vole);
        this.setNom(nom);
        this.setCouleur(couleur);
    }

    //----------------GETTERS--------------
   getRace(){
    return this.#race;
   }

   getVole(){
    return this.#vole;
   }

   getNom(){
    return this.#nom;
   }

   getCouleur(){
    return this.#couleur;
   }
   getAfficher(){
    return this.Afficher();
   }

   //---------------SETTERS-------------
   setRace(race){
    if(!race || race.length < 2){
        throw new Error ("Attention ! La race doit au minimum comprendre 2 caractères !")
    }
    this.#race = race;
   }

   setVole(vole){
    if (vole !== true && vole !== false) {
        throw new Error("le parametres doit valoir true ou false .");
    }
    this.#vole = vole;
   }

   setNom(nom) {
    if (!nom || nom.length < 4) {
        throw new Error ("Attention ! Le nom doit comprendre 4 caractères ");
    }
    this.#nom = nom ;
    }

    setCouleur(couleur) {
        if(!couleur || couleur.trim() === "") {
            throw new Error ("Attention ! La case couleur ne peut pas être vide ! ")
        }
        this.#couleur = couleur;
    }

    Afficher() {
        return (` Il s'appelle ${this.#nom}, c'est est un(e) ${this.#race} de couleur ${this.#couleur} et ${ this.#vole ? " il peut voler" : "ne peut pas voler :("}`);
    }
    
}