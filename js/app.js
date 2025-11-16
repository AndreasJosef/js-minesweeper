import gameState from "./state.js";
import { createFieldElement } from "./ui.js";

let gridSize = 8;
let numMines = 6;

const gameContainer = document.getElementById('game');
const restartButton = document.getElementById('restart');

// Connect UI to game state
gameState.addEventListener('ready', e => {

    const fields = e.detail;

    gameContainer.innerHTML = '';

    gameContainer.setAttribute('data-layout', `${gridSize}-col`);

    fields.forEach(field => {
        gameContainer.append(createFieldElement(field));
    })

});

gameState.addEventListener('update', e => {


    let fields = e.detail.fields;

    // refactor to switch on message
    switch (e.detail.message) {
        case 'game-over':
            let loosingField = e.detail.loosingField;


            fields.forEach(field => {
                let button = gameContainer.querySelector(`#field-${field.x}-${field.y}`)

                button.setAttribute('data-state-open', field.isOpen);

                if (field.value != 0) {

                    button.textContent = field.value;

                    switch (field.value) {
                        case -1:
                            button.classList.add('minefield__field--mine');
                            button.textContent = '';
                            if (field === loosingField) button.classList.add('field--looser');
                            break
                        case 1:
                            button.classList.add('minefield__field--blue');
                            break;
                        case 2:
                            button.classList.add('minefield__field--green');
                            break;
                        case 3:
                            button.classList.add('minefield__field--pink');
                            break;
                        default:
                            console.log(`Color for value: ${field.value} not defined`);
                    }

                }
            })

            break;

        case 'win':
            console.log('won');


            // open remaining 

            break;

        default:
            fields.forEach(field => {

                let button = gameContainer.querySelector(`#field-${field.x}-${field.y}`)

                button.setAttribute('data-state-open', field.isOpen);

                if (field.value != 0) {

                    button.textContent = field.value;

                    switch (field.value) {
                        case 1:
                            button.classList.add('minefield__field--blue');
                            break;
                        case 2:
                            button.classList.add('minefield__field--green');
                            break;
                        case 3:
                            button.classList.add('minefield__field--pink');
                            break;
                        default:
                            console.log(`Color for value: ${field.value} not defined`);
                    }

                }

            })

            break;
    }
})

// Conntect user input to game interface
gameContainer.addEventListener('click', e => {

    const field = e.target.id.split('-');

    // dev toggle to open fields quickly
    // e.target.setAttribute('data-state', 'open');

    let x = parseInt(field[1]);
    let y = parseInt(field[2]);

    gameState.makeMove(x, y);
})

gameContainer.addEventListener('contextmenu', e => {

    e.preventDefault();

    if (e.target.dataset.stateOpen === 'true') return;

    const field = e.target.id.split('-');

    e.target.classList.toggle('minefield__field--flag');
    e.target.disabled = !e.target.disabled;

})

restartButton.addEventListener('click', e => gameState.newGame(gridSize, numMines));

// Init the app 
gameState.newGame(gridSize, numMines);
