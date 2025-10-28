class Field {
    constructor(x, y, value) {

        this.x = x;
        this.y = y;
        this.value = value;
    }

    getValue() {
        return this.value;
    }

    setValue(value) {
        this.value = value
    }
}

class Game extends EventTarget {

    // Public Interface
    constructor() {
        super();

        this.gameSize = 0;
        this.mineCount = 0;

        this.fields = [];
    }

    newGame(size, mines) {

        if (this.fields.length) {
            this.fields = [];
        }

        this.gameSize = size;
        this.mineCount = mines;

        for (let i = 0; i < size; i++) {
            for (let j = 0; j < size; j++) {
                this.fields.push(new Field(i, j, 0));
            }
        }

        // place mines and calc hints
        this.#placeMines();

    }

    makeMove(x, y) {
        const fieldValue = this.#getValue(x,y);

        // If bomb is hit game is over
        if (fieldValue === -1){
            console.log("Game over")
            return;
        }

        console.log(fieldValue)
    }

    // Private Methods
    #placeMines() {
        // calculation minecount number of unique addresses;
        let minesPlaced = 0;


        while (minesPlaced < this.mineCount) {

            let x = Math.floor(Math.random() * this.gameSize);
            let y = Math.floor(Math.random() * this.gameSize);

            if (this.#getValue(x, y) != -1) {
                this.#setValue(x, y, -1)
                minesPlaced++;
            }
        }

        this.#calcHints();

    }

    #calcHints() {
        // Get all fields with mines
        let mines = this.fields.filter(field => field.value === -1);

        mines.forEach(mine => {

            let adjacentFieldsIdx = this.#getAdjacentFields(mine);

            adjacentFieldsIdx.forEach(idx => {

                if(this.fields[idx].value !== -1) {
                    this.fields[idx].value += 1
                }
            })

        })

        this.#publishEvent("ready", this.#getFields());
    }

    #getAdjacentFields(field) {

        let idx = this.fields.indexOf(field);
        let head = [];

        let isFirstBlock = field.x === 0;
        let isLastBlock = field.x === this.gameSize - 1;

        let isfirstSlot = idx % this.gameSize === 0;
        let isLastSlot = (idx + 1) % this.gameSize === 0;

        if (isfirstSlot) {

            head.push(idx + 1);

            if (isFirstBlock) {
                head.push(
                    idx + this.gameSize,
                    idx + this.gameSize + 1
                )
            }

            else if (isLastBlock) {
                head.push(
                    idx - this.gameSize,
                    idx - this.gameSize + 1
                )
            }

            else {
                head.push(
                    idx - this.gameSize,
                    idx - this.gameSize + 1,
                    idx + this.gameSize,
                    idx + this.gameSize + 1
                )
            }
        } 
        
        else if (isLastSlot) {

            head.push(idx - 1)

            if (isFirstBlock) {
                head.push(
                    idx + this.gameSize,
                    idx + this.gameSize - 1
                )
            }

            else if (isLastBlock) {
                head.push(
                    idx - this.gameSize,
                    idx - this.gameSize - 1
                )
            }
        } 
        
        else {
            head.push(idx - 1, idx + 1)

            if (isFirstBlock) {
                head.push(
                    idx + this.gameSize,
                    idx + this.gameSize - 1,
                    idx + this.gameSize + 1
                )
            }

            else if (isLastBlock) {
                head.push(
                    idx - this.gameSize,
                    idx - this.gameSize - 1,
                    idx - this.gameSize + 1
                )
            }

            else {
                head.push(
                    idx - this.gameSize,
                    idx - this.gameSize - 1,
                    idx - this.gameSize + 1,
                    idx + this.gameSize,
                    idx + this.gameSize - 1,
                    idx + this.gameSize + 1
                )
            }

        }

        return head;

    }

    #getFields() {
        return this.fields.slice();
    }

    #getValue(x, y) {

        return this.fields.find(field => field.x == x && field.y == y).getValue();
    }

    #setValue(x, y, value) {
        this.fields.find(field => field.x == x && field.y == y).setValue(value);
    }

    #addValue(field, value) {
        let idx = this.fields.indexOf(field);

        this.fields[idx].value += value;
    }

    #publishEvent(type, payload) {
        this.dispatchEvent(new CustomEvent(type, { detail: payload }))
    }
}

const gameState = new Game();

export default gameState;


    // openNeighbours(field) {
    //     const neighbours = this.getNeighbours(field);

    //     neighbours.forEach(neighbour => {
    //         let value = this.getFieldValue(neighbour);

    //         if (value === -1 || value >= 9) return;

    //         else if (value === 0) {
    //             this.openField(neighbour);
    //             this._publishEvent("open", { field: neighbour, value: this.getFieldValue(neighbour)-9 });
                
    //             this.openNeighbours(neighbour);
    //         }

    //         else {
    //             this.openField(neighbour);

    //             this._publishEvent("open", { field: neighbour, value: this.getFieldValue(neighbour)-9 });
    //         }
    //     })

    //     console.log(this.getMinefield())
    // }