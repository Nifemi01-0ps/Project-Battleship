import { createGame } from "./gameController";
import { renderBoard, updateBoard, bindAttackEvents } from "./domController";
const game = createGame();
const playerBoardE1 = document.querySelector('#player-board');
const computerBoardE1 = document.querySelector('#computer-board');
renderBoard(playerBoardE1);
renderBoard(computerBoardE1);
function render() {
    updateBoard(game.player.gameBoard, playerBoardE1, { showShips: true });
    updateBoard(game.computer.gameBoard, computerBoardE1);
}
bindAttackEvents(game, computerBoardE1, render);
render();