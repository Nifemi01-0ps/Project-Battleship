import { Ship, Gameboard, Player } from "./battleship.js";
describe('Ship', () => {
    test('creates a ship with correct length', () => {
        const ship = new Ship(3);
        expect(ship.length).toBe(3);
        expect(ship.hits).toBe(0);
    })
    test('hit() increases hits', () => {
    const ship = new Ship(3);
    ship.hit(); 
    expect(ship.hits).toBe(1);
    ship.hit();
    expect(ship.hits).toBe(2);
});
test('hit() does not exceed ship length', () => {
    const ship = new Ship(2);
    ship.hit();
    ship.hit();
    ship.hit();
    expect(ship.hits).toBe(2);
})
    test('isSunk() return false when not fully hit',() => {
    const ship = new Ship(3);
    ship.hit();
    ship.hit()
    expect(ship.isSunk()).toBe(false);
    })
    test('isSunk return true when fully hit', () => {
    const ship = new Ship(2);
    ship.hit();
    ship.hit();
    expect(ship.isSunk()).toBe(true);
    })
})
describe('Gameboard', () => {
    test('create an empty gameboard', () => {
        const board = new Gameboard();
        expect(board.ships).toEqual([]);
        expect(board.missedAttacks).toEqual([]);
        expect(board.hitCoordinates).toEqual([]);
    });
    test('placeShip() add a ship to the board', () => {
        const board = new Gameboard();
        const ship = new Ship(3);
        board.placeShip(ship, [[0, 0],[0, 1], [0, 2]]);
        expect(board.ships.length).toBe(1);
        expect(board.ships[0].ship).toBe(ship);
        expect(board.ships[0].coordinates).toEqual([[0, 0], [0, 1], [0, 2]]);
    })
    test('receiveAttack() register a hit', () => {
        const board = new Gameboard();
        const ship = new Ship(2);
        board.placeShip(ship, [[3, 4], [3, 5]]);
        const result = board.receiveAttack(3, 4);
        expect(result).toBe(true);
        expect(ship.hits).toBe(1);
        expect(board.hitCoordinates).toContainEqual([3, 4]);
    })
    test('receiveAttack() register a miss', () => {
        const board = new Gameboard();
        const ship = new Ship(2);
        board.placeShip(ship, [[3, 4], [3, 5]]);
        const result = board.receiveAttack(0, 0);
        expect(result).toBe(false);
        expect(board.missedAttacks).toContainEqual([0, 0]);
    })
    test('recieveAttack() return null for duplicate attacks', () => {
        const board = new Gameboard();
        const ship = new Ship(2);
        board.placeShip(ship, [[3, 4],[3, 5]]);
        board.receiveAttack(3, 4);
        const result = board.receiveAttack(3, 4);
        expect(result).toBe(null);
        expect(ship.hits).toBe(1);
    })
    test('receiveAttack() tracks attacked coordinate', () => {
        const board = new Gameboard();
        board.receiveAttack(1, 1);
        board.receiveAttack(2, 2);
        expect(board.attackedCoordinates).toContainEqual([1, 1]);
        expect(board.attackedCoordinates).toContainEqual([2, 2]);
    })
    test('allShipSunk()  returns true when ships are still afloat', () => {
        const board = new Gameboard();
        const ship = new Ship(2);
        board.placeShip(ship, [[0, 0], [0, 1]]);
        board.receiveAttack(0, 0);
        expect(board.allShipSunk()).toBe(false);
    })
    test('allShipSunk() return true when  all ship are sunk', () => {
        const board = new Gameboard();
        const ship1 = new Ship(2);
        const ship2 = new Ship(1);
        board.placeShip(ship1, [[0, 0],[0, 1]]);
        board.placeShip(ship2, [[2, 2]]);
        board.receiveAttack(0, 0);
        board.receiveAttack(0, 1);
        board.receiveAttack(2, 2);
        expect(board.allShipSunk()).toBe(true);
    })
    test('allShipSunk() return false for empty board', () => {
        const board = new Gameboard();
        expect(board.allShipSunk()).toBe(false);
    })
})
describe('Player', () => {
    test('create a human by default', () => {
        const player = new Player();
        expect(player.type).toBe('human');
        expect(player.gameBoard).toBeInstanceOf(Gameboard);
    })
    test('create a computer player', () => {
        const player = new Player('computer');
        expect(player.gameBoard).toBeInstanceOf(Gameboard);
    })
    test('each player has thier ow gameBoard', () => {
        const player1 = new Player();
        const player2 = new Player();
        expect(player1.gameBoard).not.toBe(player2.gameBoard);
    })
})