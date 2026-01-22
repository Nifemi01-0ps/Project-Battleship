import { Player, Ship } from "./battleship";
export function createGame() {
    const player = new Player('human');
    const computer = new Player('computer');
    player.gameBoard.placeShip(new Ship(2), [[0, 0], [0, 1]]);
    computer.gameBoard.placeShip(new Ship(3), [[2, 2], [2, 3], [2, 4]]);

    let currentTurn = 'human';
    function playTurn(x, y) {
        if (currentTurn === 'human') {
            computer.gameBoard.receiveAttack(x, y);
            currentTurn = 'computer';
        } else {
            const randomX = Math.floor(Math.random() * 10);
            const randomY = Math.floor(Math.random() * 10);
            player.gameBoard.receiveAttack(randomX, randomY);
            currentTurn = 'human';
        }
    }
    function isGameOver() {
        return (
            player.gameBoard.allShipSunk() ||
            computer.gameBoard.allShipSunk()
        );
    }
    return {
        player,
        computer,
        playTurn,
        isGameOver,
        getCurrentTurn: () => currentTurn,
    };
}