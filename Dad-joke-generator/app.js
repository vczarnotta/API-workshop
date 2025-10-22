//Hämta och skapa variablerna joke och jokeBtn
//Anropa funktionen
//Skapa en funktion
//I funktionen, skapa en variabel som gör om formatet till json format
//I funktionen, hämta därefter ett joke från API och gör om textinnehållet i joke-elementet till joke från API.
//Skapa en lyssnare på jokeBtn som kör funktionen när den klickas.

const jokeElement = document.querySelector("#joke");
const jokeBtn = document.querySelector("#jokeBtn");

generateJoke();

function generateJoke() {
    const config = {
        headers: {
            Accept: "application/json",
        },
    };
    fetch("https://icanhazdadjoke.com", config)
        .then((response) => response.json())
        .then((data) => {
            jokeElement.innerHTML = data.joke;
        })
}

jokeBtn.addEventListener("click", generateJoke)