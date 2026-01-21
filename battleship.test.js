import { Ship } from "./battleship";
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