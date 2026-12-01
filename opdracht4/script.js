// hier halen we de element op uit het HTML document en plaatsen we het in een variable
let outputText = document.getElementById("leeftijd");

//  vraag aan de gebruiker het jaar waarin hij/zij geboren is door middel van een prompt functie en sla dit op in de variable
let geboortejaar = prompt("in welk jaar ben je geboren");

// maak de rekensom tussen het huidige jaar en geboortejaar en sla de leeftijd op als 
let leeftijd = 2026 - Number(geboortejaar);

outputText.innerHTML = "je bent ongeveer " + leeftijd + " " + "jaar oud";

