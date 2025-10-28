import gameState from "./state.js";

let gridSize = 8;
let numMines = 10;

const gameContainer = document.getElementById('game');

// Connect UI to game state
gameState.addEventListener('ready', e => {

    const fields = e.detail;

    gameContainer.setAttribute('data-layout', `${gridSize}-col`);

    fields.forEach(field => {
        gameContainer.append(createFieldElement(field));
    })

});

// Initalize first game
gameState.newGame(gridSize, numMines);

// Conntect user input to game interface
gameContainer.addEventListener('click', e => {

    const field = e.target.id.split('-');

    // dev toggle to open fields quickly
    e.target.setAttribute('data-state', 'open');

    let x = parseInt(field[0]);
    let y = parseInt(field[1]);

    gameState.makeMove(x,y);
})

gameContainer.addEventListener('contextmenu', e => {
    e.preventDefault();
    
    const field = e.target.id.split('-');

    console.log(`Mark as bomb ${field}`);
})

// UI Elements
function createFieldElement(field){

    let button = document.createElement('button');
    
    button.id = `${field.x}-${field.y}`
    button.classList.add('minefield__field');

    return button
}
