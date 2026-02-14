let total = 0;

function roll() {
    // Pick a number
    let result = Math.floor(Math.random() * 6) + 1;
    
    // Update the dice box
    document.getElementById("dice").innerText = result;
    
    // Add to total and update the total span
    total = total + result;
    document.getElementById("total").innerText = total;
}