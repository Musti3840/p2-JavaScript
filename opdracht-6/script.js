// maak een functie aan kleur_ aanpassen
function kleur_aanpassen(){

// haal het element titel op uit het HTML bestand
let titel = document.getElementById("titel");
// maak de tekst een bepaalde kleur
titel.style.color = "red";
// pas de tekst aan naar iets anders
titel.innerHTML = "de inhoud is aangepast"
}

kleur_aanpassen();