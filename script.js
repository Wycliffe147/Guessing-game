// Game data: names and their corresponding ages

const players = {

    'Wycliffe': 18,

    'Loyce': 20,

    'Mary': 23,

    'George': 14,

    'Prince': 12,

    'Bwighane': 12,

    'Wamaka': 4,

    'Dad': 45,

    'Mom': 35,

    'Geophrey': 20,

    'Janet': 22,

    'Mirriam': 18

};

// Game state variables

let score = 0;

let currentPair = {};

let gameActive = true;

// DOM elements

const circle1 = document.getElementById('circle1');

const circle2 = document.getElementById('circle2');

const name1 = document.getElementById('name1');

const name2 = document.getElementById('name2');

const scoreDisplay = document.getElementById('score');

const equalBtn = document.getElementById('equalBtn');

const gameOverScreen = document.getElementById('gameOver');

const finalScoreDisplay = document.getElementById('finalScore');

const restartBtn = document.getElementById('restartBtn');

// Initialize game

function initGame() {

    score = 0;

    gameActive = true;

    scoreDisplay.textContent = score;

    gameOverScreen.style.display = 'none';

    generateNewPair();

}

// Generate a new pair of names

function generateNewPair() {

    if (!gameActive) return;

    

    const names = Object.keys(players);

    

    // Select two random different names

    let name1Selected, name2Selected;

    do {

        name1Selected = names[Math.floor(Math.random() * names.length)];

        name2Selected = names[Math.floor(Math.random() * names.length)];

    } while (name1Selected === name2Selected);

    

    // Store current pair data

    currentPair = {

        name1: name1Selected,

        name2: name2Selected,

        age1: players[name1Selected],

        age2: players[name2Selected]

    };

    

    // Display names

    name1.textContent = name1Selected;

    name2.textContent = name2Selected;

    

    // Add click event listeners to circles

    circle1.onclick = () => selectName(1);

    circle2.onclick = () => selectName(2);

}

// Handle name selection

function selectName(circleNumber) {

    if (!gameActive) return;

    

    const selectedAge = circleNumber === 1 ? currentPair.age1 : currentPair.age2;

    const otherAge = circleNumber === 1 ? currentPair.age2 : currentPair.age1;

    

    // Check if ages are equal

    if (currentPair.age1 === currentPair.age2) {

        // Ages are equal, this should be wrong unless they press Equal button

        gameOver();

        return;

    }

    

    // Check if selected person is older

    if (selectedAge > otherAge) {

        // Correct choice

        score++;

        scoreDisplay.textContent = score;

        

        // Add success animation

        const selectedCircle = circleNumber === 1 ? circle1 : circle2;

        selectedCircle.style.background = 'linear-gradient(45deg, #4caf50, #8bc34a)';

        

        setTimeout(() => {

            selectedCircle.style.background = 'linear-gradient(45deg, #ff6b6b, #4ecdc4)';

            generateNewPair();

        }, 500);

    } else {

        // Wrong choice

        gameOver();

    }

}

// Handle Equal button press

function handleEqualPress() {

    if (!gameActive) return;

    

    if (currentPair.age1 === currentPair.age2) {

        // Correct! Ages are equal

        score++;

        scoreDisplay.textContent = score;

        

        // Add success animation to Equal button

        equalBtn.style.background = 'linear-gradient(45deg, #4caf50, #8bc34a)';

        

        setTimeout(() => {

            equalBtn.style.background = 'linear-gradient(45deg, #ffd700, #ffb347)';

            generateNewPair();

        }, 500);

    } else {

        // Wrong choice - ages are not equal

        gameOver();

    }

}

// Handle game over

function gameOver() {

    gameActive = false;

    finalScoreDisplay.textContent = score;

    gameOverScreen.style.display = 'block';

    

    // Add game over animation to circles

    circle1.style.background = 'linear-gradient(45deg, #f44336, #d32f2f)';

    circle2.style.background = 'linear-gradient(45deg, #f44336, #d32f2f)';

    

    // Remove click listeners

    circle1.onclick = null;

    circle2.onclick = null;

}

// Restart game

function restartGame() {

    // Reset circle colors

    circle1.style.background = 'linear-gradient(45deg, #ff6b6b, #4ecdc4)';

    circle2.style.background = 'linear-gradient(45deg, #ff6b6b, #4ecdc4)';

    

    initGame();

}

// Event listeners

equalBtn.addEventListener('click', handleEqualPress);

restartBtn.addEventListener('click', restartGame);

// Keyboard support

document.addEventListener('keydown', (e) => {

    if (!gameActive) return;

    

    switch(e.key) {

        case '1':

            selectName(1);

            break;

        case '2':

            selectName(2);

            break;

        case ' ':

        case 'Enter':

            e.preventDefault();

            handleEqualPress();

            break;

    }

});

// Start the game

initGame();