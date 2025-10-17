// Wait for the DOM to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', function() {
    // Get all the div elements inside the board
    const board = document.getElementById('board');
    const squares = board.querySelectorAll('div');
    
    // Initialize game state
    let currentPlayer = 'X'; // Track whose turn it is
    let gameState = ['', '', '', '', '', '', '', '', '']; // Track the state of each square
    
    // Add the 'square' class to each div in the board
    squares.forEach(function(square, index) {
        square.classList.add('square');
        
        // Add click event listener to each square
        square.addEventListener('click', function() {
            // Only allow click if square is empty
            if (gameState[index] === '') {
                // Update the square with current player's symbol
                square.textContent = currentPlayer;
                square.classList.add(currentPlayer);
                
                // Update game state
                gameState[index] = currentPlayer;
                
                // Switch to the other player
                currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
            }
        });
        
        // Add mouseover event listener to add hover effect
        square.addEventListener('mouseenter', function() {
            // Only add hover class if square is empty
            if (gameState[index] === '') {
                square.classList.add('hover');
            }
        });
        
        // Add mouseout event listener to remove hover effect
        square.addEventListener('mouseleave', function() {
            square.classList.remove('hover');
        });
    });
});
