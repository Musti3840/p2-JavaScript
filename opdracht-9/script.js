// Schrijf een functie verberg_tekst () die de paragraaf verbergt met style.display = "none"
let text = document.getElementById("text");

function verbergTekst() {
    text.style.display = "none"
}

// Schrijf een functie toon_tekst() die de paragraaf weer laat zien met style.display = "block"
function toonTekst(){
    text.style.display = "flex";
}