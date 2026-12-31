let scoreElement = document.getElementById('score')
let highScoreElement = document.getElementById("highScore")
let canvas = document.getElementById("board");
let ctx = canvas.getContext("2d");

let cellSize = 20;
let snakeSize = cellSize * 0.75;
let gridSize = (canvas.height)/cellSize;
let tickSpeed = 120

let snake = [{ col: 3, row: 1 }, { col: 2, row: 1 }, { col: 1, row: 1 }];
let direction = { col: 1, row: 0 }
let food = { col: 0, row: 0 }
let lastMove = { col: 1, row: 0 };
let score = 0
let highScore = Number(localStorage.getItem("highScore")) // Number turns null into 0, so on first visit it wont show high as null\

const settings = document.getElementById('settings')

document.getElementById("openSettings").addEventListener("click", () => {
    clearInterval(timer)
    settings.showModal()
})

settings.addEventListener("close", () => {
    updateSettings()
    resetGame()
})


document.addEventListener("keydown", (event) => {
    if((event.key === 'ArrowUp' || event.code === 'KeyW') && (lastMove.row !== 1)){
        direction = { col: 0, row: -1 }
    } else if((event.key === 'ArrowLeft' || event.code === 'KeyA') && (lastMove.col !== 1)){
        direction = { col: -1, row: 0 }
    } else if((event.key === 'ArrowDown' || event.code === 'KeyS') && (lastMove.row !== -1)){
        direction = { col: 0, row: 1 }
    } else if((event.key === 'ArrowRight' || event.code === 'KeyD') && (lastMove.col !== -1)){
        direction = { col: 1, row: 0 }
    } else if (event.code === 'KeyR' && !settings.open) {
        resetGame()
    }
})  

let timer
resetGame()

function randomInt(min, max) {
  const minCeiled = Math.ceil(min);
  const maxFloored = Math.floor(max);
  return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled);
}

function updateSettings(){
    cellSize = Number(document.getElementById("size").value)
    tickSpeed = Number(document.getElementById("speed").value)
    gridSize = canvas.height / cellSize
    snakeSize = cellSize * 0.75
}

function updateScoreElement(newScore, gameOver = 0){
    // 0 = Game Still Playing, 1 = Self Collision, 2 = Out of Bounds
    if (gameOver == 0){
        scoreElement.textContent = `Score: ${newScore}`
    } else if (gameOver == 1) {
        scoreElement.textContent = `Self Collision, You Lose! Final Score: ${newScore}`
    } else if (gameOver == 2) {
        scoreElement.textContent = `Out of Bounds, You Lose! Final Score: ${newScore}`
    }

    updateHighScore(newScore)
}

function updateHighScore(newScore){
    if (newScore > highScore){
        localStorage.setItem("highScore", newScore)
        highScore = newScore
        highScoreElement.textContent = `High Score: ${highScore}`
    }
}

function drawCell(col, row, color, size=cellSize){
    const offset = (cellSize - size) / 2
    ctx.fillStyle = color
    ctx.fillRect(col * cellSize + offset, row * cellSize + offset, size, size)
}

function drawBoard(){
    for (let row=0; row < gridSize; row++){
        for (let  col=0; col < gridSize; col++){
            let squareColor;
            if ((row + col) % 2 === 0) {
                squareColor = "#1e1e2e";
            } else {
                squareColor = "#232336";
            }
            drawCell(col, row, squareColor)
        }
    }
}

function drawSnake(snake, color="#a6e3a1"){
    for (let i = 0; i < snake.length; i++){
        ctx.globalAlpha = 1 - 0.7 * (i / (snake.length - 1))
        drawCell(snake[i].col, snake[i].row, color, snakeSize)
    }
    ctx.globalAlpha = 1 
}

function placeFood(){
    let validFood = false
    while(!validFood){
        let colPos = randomInt(0, gridSize - 1)
        let rowPos = randomInt(0, gridSize - 1)
        if (!(snake.some(part => part.col === colPos && part.row === rowPos))) {
            food = {col: colPos, row: rowPos }
            validFood = true
            break
        }
    }
}

function drawFood(){
    drawCell(food.col, food.row, "#f38ba8");
}

function moveSnake(){
    const newHead = {col: snake[0].col + direction.col, row: snake[0].row + direction.row}
    if (newHead.col < 0 || newHead.col >= gridSize || newHead.row < 0 || newHead.row >= gridSize){
        clearInterval(timer);
        console.log(`Out of Bounds, You Lose! Final Score: ${score}`);
        updateScoreElement(score, 2)
        return;
    } else if (snake.slice(0, -1).some(part => newHead.col === part.col && newHead.row === part.row)) {
        clearInterval(timer);
        console.log(`Self Collision, You Lose! Final Score: ${score}`);
        updateScoreElement(score, 1)
        return;
    }
    lastMove = direction;
    snake.unshift(newHead)
    if (!(newHead.col === food.col && newHead.row === food.row)){
        snake.pop()
    } else {
        score++
        updateScoreElement(score)
        placeFood()
    }
}

function resetGame(){
    clearInterval(timer)
    snake = [{ col: 3, row: 1 }, { col: 2, row: 1 }, { col: 1, row: 1 }];
    direction = { col: 1, row: 0 }
    food = { col: 0, row: 0 }
    lastMove = { col: 1, row: 0 };
    score = 0
    updateScoreElement(score)
    highScoreElement.textContent = `High Score: ${highScore}`


    drawBoard()
    drawSnake(snake, 'red')
    placeFood()
    drawFood()
    timer = setInterval(tick, tickSpeed)
}

function tick(){
    moveSnake();
    drawBoard();
    drawFood();
    drawSnake(snake, 'red');
}