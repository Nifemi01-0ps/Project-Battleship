export function renderBoard(container) {
    container.setAttribute('role', 'grid');
    for (let x = 0; x < 10; x++) {
        for (let y = 0; y < 10; y++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            cell.dataset.x = x;
            cell.dataset.y = y;
            container.appendChild(cell);
        };  
    }
}
export function updateBoard(board, container, { showShips = false } = {}) {
    const cells = container.children;  
    for (const cell of cells) {
        const x = Number(cell.dataset.x);
        const y = Number(cell.dataset.y);
        cell.classList.remove('hit', 'miss', 'ship');
    if (board.missedAttacks.some(([mx, my]) => mx === x && my === y)) {
        cell.classList.add('miss');
        continue;
    }
    for (const entry of board.ships) {
        for(const [sx, sy] of entry.cord) {
            if (sx === x && sy === y) {
                if (entry.ship.hits > 0) {
                    cell.classList.add('hit');
                }
                if (showShips) {
                    cell.classList.add('ship');
                }
            }
        } 
    } 
  }  
}
export function bindAttackEvents(game, enemyBoardEl, onUpdate) {
    enemyBoardEl.addEventListener('click', (e) => {
        const cell = e.target.closest('.cell');
        if (!cell) {
            return;
        }
        const x = Number(cell.dataset.x);
        const y = Number(cell.dataset.y);
        game.playTurn(x, y);
        onUpdate();
    })  
}