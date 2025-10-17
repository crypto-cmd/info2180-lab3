// Wait for the DOM to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', function() {
    // Get all the div elements inside the board
    const board = document.getElementById('board');
    const squares = board.querySelectorAll('div');
    const status = document.getElementById('status');
    
    // Initialize game state
    let currentPlayer = 'X'; // Track whose turn it is
    let gameState = ['', '', '', '', '', '', '', '', '']; // Track the state of each square
    let gameWon = false; // Track if the game has been won
    
    // Define all winning combinations
    const winningCombinations = [
        [0, 1, 2], // Top row
        [3, 4, 5], // Middle row
        [6, 7, 8], // Bottom row
        [0, 3, 6], // Left column
        [1, 4, 7], // Middle column
        [2, 5, 8], // Right column
        [0, 4, 8], // Diagonal top-left to bottom-right
        [2, 4, 6]  // Diagonal top-right to bottom-left
    ];
    
    // Function to check if there's a winner
    function checkWinner() {
        for (let combination of winningCombinations) {
            const [a, b, c] = combination;
            if (gameState[a] !== '' && 
                gameState[a] === gameState[b] && 
                gameState[a] === gameState[c]) {
                return gameState[a]; // Return 'X' or 'O'
            }
        }
        return null; // No winner yet
    }
    
    // Add the 'square' class to each div in the board
    squares.forEach(function(square, index) {
        square.classList.add('square');
        
        // Add click event listener to each square
        square.addEventListener('click', function() {
            // Only allow click if square is empty and game hasn't been won
            if (gameState[index] === '' && !gameWon) {
                // Update the square with current player's symbol
                square.textContent = currentPlayer;
                square.classList.add(currentPlayer);
                
                // Update game state
                gameState[index] = currentPlayer;
                
                // Check if current player has won
                const winner = checkWinner();
                if (winner) {
                    gameWon = true;
                    status.textContent = `Congratulations! ${winner} is the Winner!`;
                    status.classList.add('you-won');
                } else {
                    // Switch to the other player
                    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
                }
            }
        });
        
        // Add mouseover event listener to add hover effect
        square.addEventListener('mouseenter', function() {
            // Only add hover class if square is empty and game hasn't been won
            if (gameState[index] === '' && !gameWon) {
                square.classList.add('hover');
            }
        });
        
        // Add mouseout event listener to remove hover effect
        square.addEventListener('mouseleave', function() {
            square.classList.remove('hover');
        });
    });
    
    // Add click event listener to the New Game button
    const newGameButton = document.querySelector('.btn');
    newGameButton.addEventListener('click', function() {
        // Reset game state
        gameState = ['', '', '', '', '', '', '', '', ''];
        currentPlayer = 'X';
        gameWon = false;
        
        // Clear all squares
        squares.forEach(function(square) {
            square.textContent = '';
            square.classList.remove('X', 'O');
        });
        
        // Reset status message
        status.textContent = 'Move your mouse over a square and click to play an X or an O.';
        status.classList.remove('you-won');
    });
});
