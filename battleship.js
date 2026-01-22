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
        for (const [x, y] of cord) {
            for(const entry of this.ships) {
                for(const [sx, sy] of entry.cord) {
                    if (sx === x && sy === y) {
                        throw new Error("Ships cannot overlap");
                        
                    }
                }
            }
        
        }
        this.ships.push({ ship, cord });
    }
    receiveAttack(x, y) {
        const alreadyHit = this.ships.some(entry => 
            entry.hits?.some(([hx, hy]) => hx === x && hy === y)
        );
        const alreadyMissed = this.missedAttacks.some(([mx, my]) => mx === x && my === y);
        if (alreadyHit || alreadyMissed) {
            return null;
        }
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