import { settings } from "./settings.js";
import { Minesweeper } from "./model.js";

// Creating an instance of the game state model
const minesweeper = new Minesweeper();

// DOM references
const gameUIContainer = document.getElementById('game');
const modeButtons = document.getElementById('game-mode');

// Hooking up the UI to game state changes
minesweeper.addEventListener("game-ready", e => { renderMinefield(e.detail) });
minesweeper.addEventListener("open", e => { updateField(e.detail) });

// Initialize the application
minesweeper.initialize(settings.difficulty.easy);

// Connecting user input to the model
gameUIContainer.addEventListener("click", e => makeMove(e))
modeButtons.addEventListener("click", e => setGameMode(e));

function setGameMode(e){
    const mode = String(e.target.textContent).toLowerCase();

    switch (mode){
        case 'easy':
            minesweeper.initialize(settings.difficulty.easy);
            break;
        case 'medium':
            minesweeper.initialize(settings.difficulty.medium);
            break;
        case 'hard':
            minesweeper.initialize(settings.difficulty.hard);
    }
}

function makeMove(e){

    if (e.target.tagName === 'BUTTON') {

        const fieldID = e.target.id.split('-');

        const row = parseInt(fieldID[1]);
        const col = parseInt(fieldID[2]);

        // console.log(`Clicked on field: ${[row, col]}`);

        minesweeper.move([row, col]);
    }
}

// UI Rendering
function renderMinefield(minefield) {

    gameUIContainer.innerHTML = '';

    minefield.forEach((row, rowIndex) => {
        const rowUIElement = createRowElement(rowIndex);

        row.forEach((field, fieldIndex) => {
            rowUIElement.append(createFieldElement(rowIndex, fieldIndex))
        })

        gameUIContainer.appendChild(rowUIElement);
    })


}

function updateField(message) {

    const fieldID = `button-${message.field.join("-")}`;
    const fieldValue = message.value;

    const field = gameUIContainer.querySelector(`#${fieldID}`);

    field.textContent = fieldValue;

}

function createRowElement() {
    const div = document.createElement('div');

    div.classList.add('row');

    return div
}

function createFieldElement(row, col) {
    const button = document.createElement('button');
    const id = `button-${row}-${col}`;

    button.id = id;

    return button

}

function createStartButton() {

}

