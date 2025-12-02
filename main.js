// console.log('ecco pagination');

const fetcher = new DataFetcher(10);

fetcher.getData().then(displayPokemo);


function displayPokemo(pokeArray) {
    const container = document.getElementById('pokemon-container');
    container.innerHTML = '';

    for (const pokemon of pokeArray) {
        const pokeP = document.createElement('p');
        pokeP.appendChild(document.createTextNode(pokemon.name));
        container.appendChild(pokeP);
    }
}

const previousButton = document.getElementById('previous-btn');
previousButton.addEventListener('click', previousButtonClicked);

function previousButtonClicked() {
    fetcher.previousPage().then(displayPokemo);
}

const nextButton = document.getElementById('next-btn');
nextButton.addEventListener('click', nextButtonClicked);

function nextButtonClicked() {
    fetcher.nextPage().then(displayPokemo);
}