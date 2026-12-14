const boxes = document.querySelectorAll(".box");

const statusText = document.getElementById("status");
const result = document.getElementById("result");
const message = document.getElementById("msg");

const newGameBtn = document.getElementById("newGame-btn");
const resetBtn = document.getElementById("reset-btn");

const scoreO = document.getElementById("scoreO");
const scoreX = document.getElementById("scoreX");

const playerOCard = document.getElementById("playerO-card");
const playerXCard = document.getElementById("playerX-card");

const winningPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

let turnO = true;
let gameOver = false;
let moveCount = 0;

let scores = {
    O: 0,
    X: 0
};

// Update player turn
function updateTurn() {
    const currentPlayer = turnO ? "O" : "X";

    statusText.innerHTML = `
        <span class="status-dot"></span>
        Player ${currentPlayer}'s turn
    `;

    playerOCard.classList.toggle("active", turnO);
    playerXCard.classList.toggle("active", !turnO);
}

// Handle box clicks
boxes.forEach((box, index) => {
    box.addEventListener("click", () => {

        if (gameOver || box.disabled) return;

        const currentPlayer = turnO ? "O" : "X";

        box.textContent = currentPlayer;
        box.disabled = true;

        box.classList.add(
            currentPlayer === "O" ? "o-mark" : "x-mark"
        );

        box.setAttribute(
            "aria-label",
            `Cell ${index + 1}, Player ${currentPlayer}`
        );

        moveCount++;

        if (checkWinner()) return;

        if (moveCount === 9) {
            showDraw();
            return;
        }

        turnO = !turnO;
        updateTurn();
    });
});

// Check winning combinations
function checkWinner() {

    for (const pattern of winningPatterns) {

        const [a, b, c] = pattern;

        const valueA = boxes[a].textContent;
        const valueB = boxes[b].textContent;
        const valueC = boxes[c].textContent;

        if (
            valueA !== "" &&
            valueA === valueB &&
            valueB === valueC
        ) {
            showWinner(valueA, pattern);
            return true;
        }
    }

    return false;
}

// Display winner
function showWinner(winner, pattern) {

    gameOver = true;

    scores[winner]++;
    updateScores();

    pattern.forEach(index => {
        boxes[index].classList.add("win");
    });

    disableBoxes();

    statusText.innerHTML = `
        <span class="status-dot"></span>
        Game finished
    `;

    playerOCard.classList.remove("active");
    playerXCard.classList.remove("active");

    document.getElementById("result-icon").textContent = "🏆";
    message.textContent = `Congratulations! Player ${winner} wins!`;

    result.classList.add("show");
}

// Display draw
function showDraw() {

    gameOver = true;

    disableBoxes();

    statusText.innerHTML = `
        <span class="status-dot"></span>
        Game finished
    `;

    playerOCard.classList.remove("active");
    playerXCard.classList.remove("active");

    document.getElementById("result-icon").textContent = "🤝";
    message.textContent = "It's a draw! Great game.";

    result.classList.add("show");
}

// Disable all boxes
function disableBoxes() {
    boxes.forEach(box => {
        box.disabled = true;
    });
}

// Update scoreboard
function updateScores() {
    scoreO.textContent = scores.O;
    scoreX.textContent = scores.X;
}

// Start a new round
function newGame() {

    turnO = true;
    gameOver = false;
    moveCount = 0;

    boxes.forEach((box, index) => {
        box.textContent = "";
        box.disabled = false;

        box.classList.remove(
            "o-mark",
            "x-mark",
            "win"
        );

        box.setAttribute("aria-label", `Cell ${index + 1}`);
    });

    result.classList.remove("show");

    message.textContent = "";

    updateTurn();
}

// Reset scores and start fresh
function resetGame() {

    scores.O = 0;
    scores.X = 0;

    updateScores();
    newGame();
}

// Button events
newGameBtn.addEventListener("click", newGame);
resetBtn.addEventListener("click", resetGame);

// Initialize game
updateTurn();
updateScores();
