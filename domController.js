export function renderBoard(container) {
    if (container.children.length > 0) {
        return; // 
    }
    
    container.setAttribute('role', 'grid');
    
    for (let x = 0; x < 10; x++) {
        for (let y = 0; y < 10; y++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            cell.dataset.x = x;
            cell.dataset.y = y;
            container.appendChild(cell);
        }
    }
}

export function updateBoard(board, container, { showShips = false } = {}) {
    const cells = container.children;
    
    for (const cell of cells) {
        const x = Number(cell.dataset.x);
        const y = Number(cell.dataset.y);
        
        cell.classList.remove('hit', 'miss', 'ship', 'sunk');
        
        if (board.missedAttacks.some(([mx, my]) => mx === x && my === y)) {
            cell.classList.add('miss');
            continue;
        }
        
        for (const entry of board.ships) {
            const isShipHere = entry.coordinates.some(([sx, sy]) => sx === x && sy === y);
            
            if (isShipHere) {
                if (showShips) {
                    cell.classList.add('ship');
                }
                const isHit = board.hitCoordinates.some(([hx, hy]) => hx === x && hy === y);
                
                if (isHit) {
                    cell.classList.add('hit');
                    
                    if (entry.ship.isSunk()) {
                        cell.classList.add('sunk');
                    }
                }
                break; 
            }
        }
    }
}

export function bindAttackEvents(game, enemyBoardEl, onUpdate) {
    enemyBoardEl.addEventListener('click', (e) => {
        const cell = e.target.closest('.cell');
        
        if (!cell || game.getCurrentTurn() !== 'human') {
            return;
        }
        
        const x = Number(cell.dataset.x);
        const y = Number(cell.dataset.y);
        
        const result = game.playTurn(x, y);
        
        if (!result || !result.valid) {
            return;
        }
        
        onUpdate();
        
        if (game.isGameOver()) {
            const winner = game.getWinner();
            setTimeout(() => {
                alert(`Game Over! ${winner === 'human' ? 'You Win! 🎉' : 'Computer Wins! 😞'}`);
            }, 100);
            return;
        }
        if (game.getCurrentTurn() === 'computer') {
            enemyBoardEl.style.pointerEvents = 'none';
            
            setTimeout(() => {
                const computerResult = game.playTurn();
                onUpdate();
                enemyBoardEl.style.pointerEvents = 'auto';
                if (game.isGameOver()) {
                    const winner = game.getWinner();
                    setTimeout(() => {
                        alert(`Game Over! ${winner === 'human' ? 'You Win! 🎉' : 'Computer Wins! 😞'}`);
                    }, 100);
                }
            }, 500);
        }
    });
}