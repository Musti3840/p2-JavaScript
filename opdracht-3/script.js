let outputText = document.getElementById("Naam")

let naam = prompt("wat is je naam");

let output = "Hallo" + " " +  naam + " " + "welkom bij mijn eerste JavaScript-pagina";

outputText.innerHTML = output;

console.log(output);