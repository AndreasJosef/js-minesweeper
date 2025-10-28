export class Minesweeper extends EventTarget {

    constructor() {
        super()

        this.minefield = [];
        this.gameMineCount = 0;
        this.gameSize = 0;

    }

    initialize(mode) {

        this.gameMineCount = mode.mines;
        this.gameSize = mode.size;

        for (let row = 0; row < mode.size; row++) {

            this.minefield[row] = [];

            for (let col = 0; col < mode.size; col++) {
                this.minefield[row][col] = 0;
            }
        }

        this.shuffle();

    }

    shuffle() {
        let minesPlaced = 0;
        let currentRow = 0;

        while (minesPlaced < this.gameMineCount) {

            if (currentRow > this.gameSize - 1) currentRow = 0;

            let row = this.minefield[currentRow]
            let rowMineCount = this.getRandomInt(2);

            if (rowMineCount === 1) {
                let minePosition = this.getRandomInt(row.length)
                row[minePosition] = -1;

                minesPlaced++
            }

            currentRow++
        }

        this.calculateHints();
        console.log(this.minefield);
    }

    calculateHints() {
        let minedFields = this.getMinedFields();

        minedFields.forEach(field => {
            let neighbours = this.getNeighbours(field);

            neighbours.forEach(neighbour => {

                if (!this.fieldIsMine(neighbour)) {
                    this.minefield[neighbour[0]][neighbour[1]] += 1;
                }
            })
        })

        this._publishEvent("game-ready", this.getMinefield());
    }

    getMinedFields() {
        // Returns an array of field vectors [[row, col], [row, col], ... ] with all fields containing mines
        let fields = []

        for (let row = 0; row < this.minefield.length; row++) {

            let idx = this.minefield[row].indexOf(-1);

            while (idx !== -1) {
                fields.push([row, idx]);
                idx = this.minefield[row].indexOf(-1, idx + 1);
            }

        }

        return fields

    }

    getNeighbours(field) {
        /**
         * Returns an array of field vectors containing with the given fields neighbours
         * @params field = [x,y]
         */

        let neighbours;

        // returns an array of field vectors that touch a given field
        let row = field[0];
        let col = field[1];

        // col - 1, col + 1, row + 1 & col + 1, row + 1 & col - 1
        switch (row) {
            // First Row
            case 0:

                if (col == 0) {
                    neighbours = [
                        [row, col + 1],
                        [row + 1, col],
                        [row + 1, col + 1],
                    ]

                } else if (col == this.gameSize - 1) {
                    neighbours = [
                        [row, col - 1],
                        [row + 1, col - 1],
                        [row + 1, col]
                    ]
                }
                else {
                    neighbours = [
                        [row, col + 1],
                        [row, col - 1],
                        [row + 1, col],
                        [row + 1, col + 1],
                        [row + 1, col - 1]
                    ]
                }


                break

            // Last Row
            case this.gameSize - 1:
                if (col == 0) {
                    neighbours = [
                        [row, col + 1],
                        [row - 1, col],
                        [row - 1, col + 1]
                    ]

                } else if (col == this.gameSize - 1) {
                    neighbours = [
                        [row, col - 1],
                        [row - 1, col - 1],
                        [row - 1, col]
                    ]
                }
                else {
                    neighbours = [
                        [row, col + 1],
                        [row, col - 1],
                        [row - 1, col],
                        [row - 1, col + 1],
                        [row - 1, col - 1]
                    ]
                }

                break

            // All other Rows
            default:
                if (col == 0) {
                    neighbours = [
                        [row, col + 1],
                        [row + 1, col],
                        [row - 1, col],
                        [row - 1, col + 1],
                        [row + 1, col + 1]
                    ]

                } else if (col == this.gameSize - 1) {
                    neighbours = [
                        [row, col - 1],
                        [row - 1, col],
                        [row + 1, col],
                        [row - 1, col - 1],
                        [row + 1, col - 1]
                    ]
                }
                else {
                    neighbours = [
                        [row, col + 1],
                        [row, col - 1],
                        [row - 1, col],
                        [row - 1, col + 1],
                        [row - 1, col - 1],
                        [row + 1, col],
                        [row + 1, col + 1],
                        [row + 1, col - 1]
                    ]
                }

        }


        return neighbours;

    }

    getHint(field) {
        return this.minefield[field[0]][field[1]];
    }

    fieldIsMine(field) {
        return this.minefield[field[0]][field[1]] === -1;
    }

    fieldIsEmpty(field) {
        return this.minefield[field[0]][field[1]] === 0;
    }

    fieldIsOpen(field) {
        return this.getFieldValue(field) >= 9;
    }

    getRandomInt(max) {
        return Math.floor(Math.random() * max);
    }

    getFieldValue(field) {
        return this.minefield[field[0]][field[1]];
    }

    openNeighbours(field) {
        const neighbours = this.getNeighbours(field);

        neighbours.forEach(neighbour => {
            let value = this.getFieldValue(neighbour);

            if (value === -1 || value >= 9) return;

            else if (value === 0) {
                this.openField(neighbour);
                this._publishEvent("open", { field: neighbour, value: this.getFieldValue(neighbour)-9 });
                
                this.openNeighbours(neighbour);
            }

            else {
                this.openField(neighbour);

                this._publishEvent("open", { field: neighbour, value: this.getFieldValue(neighbour)-9 });
            }
        })

        console.log(this.getMinefield())
    }

    openField(field) {
        let row = field[0];
        let col = field[1];

        this.minefield[row][col] += 9;
    }

    move(field) {

        if (this.fieldIsOpen(field)) return;

        let fieldValue;


        if (this.fieldIsMine(field)) {
            console.log("GAME OVER");
            return;

        } else if (this.fieldIsEmpty(field)) {
            console.log("Open all the empty neighbours");

            this.openNeighbours(field);
            this.minefield[field[0]][field[1]] += 9;

            fieldValue = 0;

        } else {
            fieldValue = this.getHint(field);
            this.minefield[field[0]][field[1]] += 9;
        }

        this._publishEvent("open", { field: field, value: fieldValue });

        this.checkWin();


    }

    checkWin() {

        const flatMinefield = this.minefield.flat(1);
        const fieldsRemaining = flatMinefield.filter(value => (value >= 0 && value < 9) )

        if (fieldsRemaining.length === 0) {

            console.log("Round Finished!");
            return true
        }

        return false
    }

    getMinefield() {
        return this.minefield.slice();
    }

    _publishEvent(type, payload) {
        this.dispatchEvent(new CustomEvent(type, { detail: payload }))
    }
}

