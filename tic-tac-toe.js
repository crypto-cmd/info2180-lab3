// Wait for the DOM to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', function() {
    // Get all the div elements inside the board
    const board = document.getElementById('board');
    const squares = board.querySelectorAll('div');
    
    // Add the 'square' class to each div in the board
    squares.forEach(function(square) {
        square.classList.add('square');
    });
});
