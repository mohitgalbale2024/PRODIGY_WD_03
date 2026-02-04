// ========================================
// Game State Variables
// ========================================
let board = ['', '', '', '', '', '', '', '', '']; // Game board array
let currentPlayer = 'X'; // Current player (X or O)
let gameActive = true; // Is game currently active
let gameMode = 'pvp'; // Game mode: 'pvp' (Player vs Player) or 'pvc' (Player vs Computer)

// Score tracking
let scores = {
    X: 0,
    O: 0,
    draw: 0
};

// ========================================
// Winning Combinations
// ========================================
const winningConditions = [
    [0, 1, 2], // Top row
    [3, 4, 5], // Middle row
    [6, 7, 8], // Bottom row
    [0, 3, 6], // Left column
    [1, 4, 7], // Middle column
    [2, 5, 8], // Right column
    [0, 4, 8], // Diagonal top-left to bottom-right
    [2, 4, 6]  // Diagonal top-right to bottom-left
];

// ========================================
// DOM Elements
// ========================================
const cells = document.querySelectorAll('.cell');
const playerTurnDisplay = document.getElementById('playerTurn');
const gameMessageDisplay = document.getElementById('gameMessage');
const restartBtn = document.getElementById('restartBtn');
const resetBtn = document.getElementById('resetBtn');
const pvpModeBtn = document.getElementById('pvpMode');
const pvcModeBtn = document.getElementById('pvcMode');
const scoreXDisplay = document.getElementById('scoreX');
const scoreODisplay = document.getElementById('scoreO');
const scoreDrawDisplay = document.getElementById('scoreDraw');

// ========================================
// Event Listeners
// ========================================
// Add click event to each cell
cells.forEach(cell => {
    cell.addEventListener('click', handleCellClick);
});

// Mode selection buttons
pvpModeBtn.addEventListener('click', () => setGameMode('pvp'));
pvcModeBtn.addEventListener('click', () => setGameMode('pvc'));

// Control buttons
restartBtn.addEventListener('click', restartGame);
resetBtn.addEventListener('click', resetGame);

// ========================================
// Game Mode Functions
// ========================================
/**
 * Set game mode (Player vs Player or Player vs Computer)
 * @param {string} mode - 'pvp' or 'pvc'
 */
function setGameMode(mode) {
    gameMode = mode;
    
    // Update button styles
    if (mode === 'pvp') {
        pvpModeBtn.classList.add('active');
        pvcModeBtn.classList.remove('active');
    } else {
        pvcModeBtn.classList.add('active');
        pvpModeBtn.classList.remove('active');
    }
    
    // Restart game with new mode
    restartGame();
}

// ========================================
// Main Game Functions
// ========================================

/**
 * Handle cell click event
 * @param {Event} event - Click event
 */
function handleCellClick(event) {
    const clickedCell = event.target;
    const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));

    // Check if cell is already filled or game is not active
    if (board[clickedCellIndex] !== '' || !gameActive) {
        return;
    }

    // Update cell and check game status
    updateCell(clickedCell, clickedCellIndex);
    checkResult();

    // If game is still active and in PvC mode and it's O's turn (computer)
    if (gameActive && gameMode === 'pvc' && currentPlayer === 'O') {
        // Disable clicks temporarily
        cells.forEach(cell => cell.classList.add('disabled'));
        
        // Computer makes move after short delay
        setTimeout(() => {
            computerMove();
            cells.forEach(cell => cell.classList.remove('disabled'));
        }, 500);
    }
}

/**
 * Update cell with current player's mark
 * @param {HTMLElement} cell - Cell element
 * @param {number} index - Cell index
 */
function updateCell(cell, index) {
    board[index] = currentPlayer;
    cell.textContent = currentPlayer;
    cell.classList.add(currentPlayer.toLowerCase());
}

/**
 * Switch to the other player
 */
function changePlayer() {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    playerTurnDisplay.textContent = currentPlayer;
}

/**
 * Check game result (win, draw, or continue)
 */
function checkResult() {
    let roundWon = false;
    let winningCombination = null;

    // Check all winning conditions
    for (let i = 0; i < winningConditions.length; i++) {
        const condition = winningConditions[i];
        const a = board[condition[0]];
        const b = board[condition[1]];
        const c = board[condition[2]];

        // Skip if any cell is empty
        if (a === '' || b === '' || c === '') {
            continue;
        }

        // Check if all three cells match
        if (a === b && b === c) {
            roundWon = true;
            winningCombination = condition;
            break;
        }
    }

    // Handle win condition
    if (roundWon) {
        announceWinner(currentPlayer, winningCombination);
        gameActive = false;
        updateScore(currentPlayer);
        return;
    }

    // Check for draw
    const roundDraw = !board.includes('');
    if (roundDraw) {
        announceDraw();
        gameActive = false;
        updateScore('draw');
        return;
    }

    // Continue game - switch player
    changePlayer();
}

/**
 * Announce winner and highlight winning cells
 * @param {string} winner - Winning player (X or O)
 * @param {Array} combination - Winning cell indices
 */
function announceWinner(winner, combination) {
    const playerName = (gameMode === 'pvc' && winner === 'O') ? 'Computer' : `Player ${winner}`;
    gameMessageDisplay.textContent = `🎉 ${playerName} Wins!`;
    gameMessageDisplay.classList.add('winner');
    
    // Highlight winning cells
    combination.forEach(index => {
        cells[index].classList.add('winning');
    });
}

/**
 * Announce draw
 */
function announceDraw() {
    gameMessageDisplay.textContent = `🤝 It's a Draw!`;
    gameMessageDisplay.classList.add('draw');
}

/**
 * Update score display
 * @param {string} result - 'X', 'O', or 'draw'
 */
function updateScore(result) {
    if (result === 'X') {
        scores.X++;
        scoreXDisplay.textContent = scores.X;
    } else if (result === 'O') {
        scores.O++;
        scoreODisplay.textContent = scores.O;
    } else if (result === 'draw') {
        scores.draw++;
        scoreDrawDisplay.textContent = scores.draw;
    }
}

// ========================================
// Computer AI Functions
// ========================================

/**
 * Computer makes a move (simple AI)
 */
function computerMove() {
    if (!gameActive) return;

    // Try to win
    const winMove = findBestMove('O');
    if (winMove !== -1) {
        makeComputerMove(winMove);
        return;
    }

    // Try to block player from winning
    const blockMove = findBestMove('X');
    if (blockMove !== -1) {
        makeComputerMove(blockMove);
        return;
    }

    // Take center if available
    if (board[4] === '') {
        makeComputerMove(4);
        return;
    }

    // Take a corner
    const corners = [0, 2, 6, 8];
    const availableCorners = corners.filter(index => board[index] === '');
    if (availableCorners.length > 0) {
        const randomCorner = availableCorners[Math.floor(Math.random() * availableCorners.length)];
        makeComputerMove(randomCorner);
        return;
    }

    // Take any available cell
    const availableCells = board.map((cell, index) => cell === '' ? index : null).filter(val => val !== null);
    if (availableCells.length > 0) {
        const randomCell = availableCells[Math.floor(Math.random() * availableCells.length)];
        makeComputerMove(randomCell);
    }
}

/**
 * Find best move for given player (win or block)
 * @param {string} player - 'X' or 'O'
 * @returns {number} - Best move index or -1 if none found
 */
function findBestMove(player) {
    for (let i = 0; i < winningConditions.length; i++) {
        const condition = winningConditions[i];
        const a = board[condition[0]];
        const b = board[condition[1]];
        const c = board[condition[2]];

        // Check if two cells match the player and one is empty
        if (a === player && b === player && c === '') return condition[2];
        if (a === player && c === player && b === '') return condition[1];
        if (b === player && c === player && a === '') return condition[0];
    }
    return -1;
}

/**
 * Execute computer's move
 * @param {number} index - Cell index
 */
function makeComputerMove(index) {
    const cell = cells[index];
    updateCell(cell, index);
    checkResult();
}

// ========================================
// Game Control Functions
// ========================================

/**
 * Restart game (keep scores)
 */
function restartGame() {
    board = ['', '', '', '', '', '', '', '', ''];
    currentPlayer = 'X';
    gameActive = true;
    playerTurnDisplay.textContent = currentPlayer;
    gameMessageDisplay.textContent = '';
    gameMessageDisplay.classList.remove('winner', 'draw');

    // Clear all cells
    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('x', 'o', 'winning', 'disabled');
    });
}

/**
 * Reset entire game (including scores)
 */
function resetGame() {
    restartGame();
    
    // Reset scores
    scores = {
        X: 0,
        O: 0,
        draw: 0
    };
    
    scoreXDisplay.textContent = '0';
    scoreODisplay.textContent = '0';
    scoreDrawDisplay.textContent = '0';
}

// ========================================
// Initialize Game
// ========================================
// Game is ready to play on page load
console.log('Tic-Tac-Toe game initialized!');
