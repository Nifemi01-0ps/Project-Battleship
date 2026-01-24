export class Ship {
    constructor(length) {
        this.length = length;
        this.hits = 0;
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
        this.hitCoordinates = []
        this.attackedCoordinates = [];
    }
    placeShip(ship, coordinates) {
        for (const [x, y] of coordinates) {
            for (const entry of this.ships) {
                for (const [sx, sy] of entry.coordinates) {
                 if (sx === x && sy === y) {
                    throw new Error("Ships cannot overlap");
                 }   
                }
            }
        }
        this.ships.push({ ship, coordinates });
    }
    receiveAttack(x, y) {
        const alreadyAttacked = this.attackedCoordinates.some(
            ([ax, ay]) => ax === x && ay === y
        );
        if (alreadyAttacked) {
            return null;
        }
        this.attackedCoordinates.push([x, y]);

        for (const entry of this.ships) {
            for (const [sx, sy] of entry.coordinates) {
                if (sx === x & sy === y) {
                    entry.ship.hit();
                    this.hitCoordinates.push([x, y]);
                    return true;
                }
            }
        }
        this.missedAttacks.push([x, y]);
        return false;
    }
    allShipSunk() {
        return this.ships.length > 0 && this.ships.every(entry => entry.ship.isSunk());
    }
}
export class Player {   
    constructor(type = 'human') {
        this.type = type;
        this.gameBoard = new Gameboard();
    }
}