class Field {
    constructor(x, y, value) {

        this.x = x;
        this.y = y;
        this.value = value;
        this.isShown = false;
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
        this.gameStatus = null;

        this.fields = [];

        this.fieldsUpdated = [];

        this.loosingField = null;
    }

    newGame(size, mines) {

        if (this.fields.length) {
            this.fields = [];
            this.fieldsUpdated = [];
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

        this.gameStatus = 'ready';
        
        this.#publishEvent("ready", this.fields.slice());

        console.log(this.fields)

    }

    makeMove(x, y) {

        const field = this.fields.find(field => field.x === x && field.y === y);

        console.log(field);

        if (this.gameStatus !== 'ready') return;

        

        // If bomb is hit game is over
        if (field.value === -1){

            this.gameStatus = 'finished';
            field.isOpen = true;

            this.loosingField = field;

            this.fields.forEach(field => {

                field.isOpen = true;
                this.fieldsUpdated.push(field);

            })
            
            this.#publishEvent('update', {message: 'game-over', fields: this.fieldsUpdated, loosingField: this.loosingField});

            return;
        } 

        if (!field.isOpen) {
            field.isOpen = true; 
            this.fieldsUpdated.push(field);
        }
        
        // Open neighbours when clicking on empty field
        if (field.value === 0) this.#openAdjacentFields(field);


        if (this.#getRemainingCount() === 0) {
            this.gameStatus = 'finished';

            let mines = this.fields.filter(field => field.value === -1);

            this.#publishEvent('update', {message: 'win', fields: mines});

            return
             
        };

        this.#publishEvent('update', {message: '', fields: this.fieldsUpdated.slice()});

        // Clean up 
        this.fieldsUpdated = [];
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

    }

    #getRemainingCount() {
        let fields = this.#getFields();
        let remaining = fields.filter(field => field.value >= 0 && !field.isOpen );

        return remaining.length;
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

    #openAdjacentFields(field) {
        let neighbours = this.#getAdjacentFields(field);

        neighbours.forEach(idx => {
            let field = this.fields[idx];

            if (field.isOpen || field.value === -1) return 

            field.isOpen = true;
            this.fieldsUpdated.push(field);

            if (field.value == 0) {

                this.#openAdjacentFields(field);
            }

        })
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

    #publishEvent(type, payload) {
        this.dispatchEvent(new CustomEvent(type, { detail: payload }))
    }
}

// Create and expose singleton so I can use the same state accross the app
const gameState = new Game();

export default gameState;
