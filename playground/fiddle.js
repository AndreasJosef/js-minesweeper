const grids = [8, 16, 24]

let bombs = 2;

const minefield = [
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0]
]

function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

function getRandomArbitrary(min, max) {
    return Math.random() * (max - min) + min;
}

function createMinefield() {

    minefield.forEach((row, i) => {
        let mineslots = [];
        let isLastRow = (i === minefield.length - 1);
        let numMines = 0;

        // Abort if now Bombs left
        if (bombs === 0) return;

        // Determine number of mines
        if (isLastRow) {
            numMines = bombs
        } else {
            numMines = getRandomInt(bombs);
        }

        // update bombs left
        bombs = bombs - numMines;

        // clac mine placment
        mineslots = getRandomSet(numMines, row.length)

        console.log(
            `
                Number of bombs left: ${bombs}
                Number of bombs for this row: ${numMines}
                Slots for those mines: ${mineslots}
            `
        );

        // place mines
        mineslots.forEach(slot => row[slot] = -1)

    });

    return true;

}

// Utility Functions
// Returns an array of any number of unique random values within a given range
function getRandomSet(size, max) {

    let set = [];

    for ( let i = 0; i < size; i++) {
        let random = getRandomInt(max);

        while (set.indexOf(random) != -1) {
            random = getRandomInt(max);
        }

        set[i] = random;
    }


    return set;
}