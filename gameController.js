import { Player, Ship } from "./battleship.js";

export function createGame() {
    const player = new Player('human');
    const computer = new Player('computer');
    
    // Place ships for both players
    player.gameBoard.placeShip(new Ship(5), [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4]]); // Carrier
    player.gameBoard.placeShip(new Ship(4), [[2, 0], [2, 1], [2, 2], [2, 3]]); // Battleship
    player.gameBoard.placeShip(new Ship(3), [[4, 0], [4, 1], [4, 2]]); // Cruiser
    
    computer.gameBoard.placeShip(new Ship(5), [[1, 1], [1, 2], [1, 3], [1, 4], [1, 5]]); // Carrier
    computer.gameBoard.placeShip(new Ship(4), [[3, 7], [4, 7], [5, 7], [6, 7]]); // Battleship
    computer.gameBoard.placeShip(new Ship(3), [[8, 2], [8, 3], [8, 4]]); // Cruiser

    let currentTurn = 'human';
    
    function playTurn(x, y) {
        if (currentTurn === 'human') {
            if (x === undefined || y === undefined) {
                return { valid: false, message: 'Coordinates required for human turn' };
            }
            
            const result = computer.gameBoard.receiveAttack(x, y);
            
            if (result === null) {
                return { valid: false, message: 'Already attacked this coordinate' };
            }
            
            currentTurn = 'computer';
            return { 
                valid: true, 
                hit: result, 
                player: 'human', 
                x, 
                y,
                sunk: result && isShipSunkAt(computer.gameBoard, x, y)
            };
        } else {
            let randomX, randomY, result;
            do {
                randomX = Math.floor(Math.random() * 10);
                randomY = Math.floor(Math.random() * 10);
                result = player.gameBoard.receiveAttack(randomX, randomY);
            } while (result === null);
            
            currentTurn = 'human';
            return { 
                valid: true, 
                hit: result, 
                player: 'computer', 
                x: randomX, 
                y: randomY,
                sunk: result && isShipSunkAt(player.gameBoard, randomX, randomY)
            };
        }
    }
    
    function isShipSunkAt(gameBoard, x, y) {
        for (const entry of gameBoard.ships) {
            for (const [sx, sy] of entry.coordinates) {
                if (sx === x && sy === y) {
                    return entry.ship.isSunk();
                }
            }
        }
        return false;
    }
    
    function isGameOver() {
        return (
            player.gameBoard.allShipSunk() ||
            computer.gameBoard.allShipSunk()
        );
    }
    
    function getWinner() {
        if (player.gameBoard.allShipSunk()) return 'computer';
        if (computer.gameBoard.allShipSunk()) return 'human';
        return null;
    }
    
    function getCurrentTurn() {
        return currentTurn;
    }
    
    return {
        player,
        computer,
        playTurn,
        isGameOver,
        getWinner,
        getCurrentTurn,
    };
}