export class Ship {
    constructor(length) {
        this.length = length;
        this.hits = 0
    }
    hits() {
        if (this.hits < this.length) {
            this.hits++;
        }
    }
    isSunk() {
        return this.hits >= this.length;
    }
}