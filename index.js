import { createGame } from "./gameController.js";
import { renderBoard, updateBoard, bindAttackEvents } from "./domController.js";
const game = createGame();
const playerBoardEl = document.querySelector('#player-board');
const computerBoardEl = document.querySelector('#computer-board');
const statusEl = document.querySelector('#status');
if (!playerBoardEl || !computerBoardEl) {
    console.error('Board elements not found in DOM');
    throw new Error('Required board elements are missing');
}
renderBoard(playerBoardEl);
renderBoard(computerBoardEl);
function render() {
    updateBoard(game.player.gameBoard, playerBoardEl, { showShips: true });
    updateBoard(game.computer.gameBoard, computerBoardEl);
    if (statusEl) {
        if (game.isGameOver()) {
            const winner = game.getWinner();
            statusEl.textContent = `Game Over! ${winner === 'human' ? 'You Win! 🎉' : 'Computer Wins! 😞'}`;
            statusEl.className = 'game-over';
        } else {
            const turn = game.getCurrentTurn();
            statusEl.textContent = turn === 'human' ? 'Your Turn - Click on enemy board to attack!' : "Computer's Turn...";
            statusEl.className = turn === 'human' ? 'human-turn' : 'computer-turn';
        }
    }
}
bindAttackEvents(game, computerBoardEl, render);
render();