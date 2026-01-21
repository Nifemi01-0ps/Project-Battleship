export class Ship {
    constructor(length) {
        this.length = length;
        this.hits = 0
    }
    hit() {
        if (this.hits < this.length) {
            this.hits++;
        }
    }
    isSunk() {
        return this.hits >= this.length;
    }
}
export class Gameboard {
    constructor() {
        this.ships = [];
        this.missedAttacks = [];
    }
    placeShip(ship, cord) {
        this.ships.push({ ship, cord });
    }
    receiveAttack(x, y) {
        for (const entry of this.ships) {
            for (const [sx, sy] of entry.cord) {
                if (sx === x && sy === y) {
                    entry.ship.hit();
                    return true;
                };
            };
        }
        this.missedAttacks.push([x, y]);
        return false;
    }
    allShipSunk() {
        return this.ships.every(entry => entry.ship.isSunk());
    }
}
export class Player {
    constructor(type = 'human') {
        this.type = type;
        this.gameBoard = new Gameboard();
    }
}