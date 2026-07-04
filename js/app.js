let pearlsCollected = 0;

const pearlsCountDisplay = document.querySelector('#pearl-count');
const collectButton = document.querySelector('#collect-btn');
const messageParagraph = document.querySelector('#game-message');

collectButton.addEventListener('click', function(){
    pearlsCollected = pearlsCollected + 1;

    pearlsCountDisplay.textContent = `Pearls collected: ${pearlsCollected}`;

    if (pearlsCollected >= 10) {
        messageParagraph.textContent = "you won! You collected 10 pearls";
    }
});