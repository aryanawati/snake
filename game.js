let scoreElement = document.getElementById('score')
let canvas = document.getElementById("board");
let ctx = canvas.getContext("2d");
ctx.fillStyle = "blue";
ctx.fillRect(0, 0, 400, 400);

const cellSize = 50;
const gridSize = (canvas.height)/cellSize;

let snake = [{ col: 3, row: 1 }, { col: 2, row: 1 }, { col: 1, row: 1 }];
let direction = { col: 1, row: 0 }
let food = { col: 0, row: 0 }
let score = 0

document.addEventListener("keydown", (event) => {
    if((event.key === 'ArrowUp' || event.code === 'KeyW') && (direction.row !== 1)){
        direction = { col: 0, row: -1 }
    } else if((event.key === 'ArrowLeft' || event.code === 'KeyA') && (direction.col !== 1)){
        direction = { col: -1, row: 0 }
    } else if((event.key === 'ArrowDown' || event.code === 'KeyS') && (direction.row !== -1)){
        direction = { col: 0, row: 1 }
    } else if((event.key === 'ArrowRight' || event.code === 'KeyD') && (direction.col !== -1)){
        direction = { col: 1, row: 0 }
    }
})

drawBoard()
drawSnake(snake, 'red')
placeFood()
drawFood()
const timer = setInterval(tick, 300); 

function randomInt(min, max) {
  const minCeiled = Math.ceil(min);
  const maxFloored = Math.floor(max);
  return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled);
}

function updateScore(newScore){
    scoreElement.textContent = `Score: ${newScore}`
}

function drawCell(col, row, color){
    ctx.fillStyle = color
    ctx.fillRect(col * cellSize, row * cellSize, cellSize, cellSize)
}

function drawBoard(){
    for (let row=0; row < gridSize; row++){
        for (let  col=0; col < gridSize; col++){
            let squareColor;
            if ((row + col) % 2 === 0) {
                squareColor = "black";
            } else {
                squareColor = "white";
            }
            drawCell(col, row, squareColor)
        }
    }
}

function drawSnake(snake, color){
    for (let i = 0; i < snake.length; i++){
        drawCell(snake[i].col, snake[i].row, color)
    }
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
    drawCell(food.col, food.row, 'green');
}

function moveSnake(){
    const newHead = {col: snake[0].col + direction.col, row: snake[0].row + direction.row}
    if (newHead.col < 0 || newHead.col >= gridSize || newHead.row < 0 || newHead.row >= gridSize){
        clearInterval(timer);
        console.log('Out of Bounds, You Lose!');
        return;
    } else if (snake.some(part => newHead.col === part.col && newHead.row === part.row)) {
        clearInterval(timer);
        console.log('Self collision, you lose!');
        return;
    }
    snake.unshift(newHead)
    if (!(newHead.col === food.col && newHead.row === food.row)){
        snake.pop()
    } else {
        score++
        updateScore(score)
        placeFood()
    }
}



function tick(){
    moveSnake();
    drawBoard();
    drawFood();
    drawSnake(snake, 'red');
}



