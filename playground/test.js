function Field(x, y, value) {

    this.x = x;
    this.y = y;
    this.value = value;
}

Field.prototype.getValue = function () {
    return this.value;
}

function Game(size) {
    this.size = size;
    this.fields = [];
}

Game.__proto__ = [[EventTarget]];

Game.prototype.newGame = function () {

    for (let i = 1; i <= this.size; i++) {
        for (let j = 1; j <= this.size; j++) {

            this.fields.push(new Field(i, j, 0));

        }
    }
}

Game.prototype.getFields = function () {
    return this.fields.slice();
}

const minesweeper = new Game(8);


minesweeper.newGame();

const fields = minesweeper.getFields();

fields.forEach(field => {
    console.log(`Field ${field.x}, ${field.y} value is: ${field.value}`);
})

console.log(minesweeper.__proto__);

minesweeper.addEventListener();