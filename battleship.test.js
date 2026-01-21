import { Ship, Gameboard, Player } from "./battleship";
describe('Ship', ()=> {
    test('Create a ship with a given length', () => {
        const ship = new Ship(3);
        expect(ship.length).toBe(3);
    });
    test('ship is not sunk when created', () => {
        const ship = new Ship(3);
        expect(ship.isSunk()).toBe(false);
    });
    test('hit() registers damage without sinking too early', () => {
        const ship = new Ship(3);
        ship.hit();
        ship.hit();
        expect(ship.isSunk()).toBe(false);
    });
    test('hit() registers damage and ship sink', () => {
        const ship = new Ship(3);
        ship.hit();
        ship.hit();
        ship.hit()
        expect(ship.isSunk()).toBe(true);
    })
})
describe('Gameboard', () => {
    let board;
    let destroyer;
    let submarine;
    beforeEach(() => {
        board = new Gameboard();
        destroyer = new Ship(2);
        submarine = new Ship(3)

        board.placeShip(destroyer, [[0, 0], [0, 1]]);
        board.placeShip(submarine, [[2, 2], [2, 3], [2, 4]]);
    })
    test('ships are placed correctly', () => {
    expect(board.ships.length).toBe(2);
    expect(board.ships[0].ship).toBe(destroyer);
    expect(board.ships[1].ship).toBe(submarine);
    });
    test('receiveAttack hit a ship', () => {
        const result = board.receiveAttack(0, 0);
        expect(result).toBe(true);
        expect(destroyer.isSunk()).toBe(false);
    })
    test('receiveAttack record a miss', () => {
        const result = board.receiveAttack(9, 9);
        expect(result).toBe(false);
        expect(board.missedAttacks).toContainEqual([9, 9]);
    });

})
describe('Player', () => {
    test('player has a gameboard', () => {
        const player = new Player();
        expect(player.gameBoard).toBeDefined();
    })
    test('player is a human by default', () => {
        const player = new Player();
        expect(player.type).toBe('human');
    })
    test('create computer player', () => {
        const computer = new Player('computer');
        expect(computer.type).toBe('computer')
    })
    test('each player has thier own gameboard', () => {
        const player1 = new Player();
        const player2 = new Player();
        expect(player1.gameBoard).not.toBe(player2.gameBoard);
    })
})