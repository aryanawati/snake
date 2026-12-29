let canvas = document.getElementById("board");
let ctx = canvas.getContext("2d");
ctx.fillStyle = "blue";
ctx.fillRect(0, 0, 400, 400);

const cellSize = 50;
const gridSize = (canvas.height)/cellSize;

let snake = [{ col: 3, row: 1 }, { col: 2, row: 1 }, { col: 1, row: 1 }];
let direction = { col: 1, row: 0 }

document.addEventListener("keydown", (event) => {
    if((event.key === 'ArrowUp' || event.code === 'KeyW') && (direction.row !== 1)){
        direction = { col: 0, row: -1 }
    } else if((event.key === 'ArrowLeft' || event.code === 'KeyA') && (direction.row !== 1)){
        direction = { col: -1, row: 0 }
    } else if((event.key === 'ArrowDown' || event.code === 'KeyS') && (direction.row !== -1)){
        direction = { col: 0, row: 1 }
    } else if((event.key === 'ArrowRight' || event.code === 'KeyD') && (direction.row !== -1)){
        direction = { col: 1, row: 0 }
    }
})

drawBoard()
drawSnake(snake, 'red')
setInterval(tick, 300); 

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

function moveSnake(){
    const newHead = {col: snake[0].col + direction.col, row: snake[0].row + direction.row}
    snake.unshift(newHead)
    snake.pop()
}

function tick(){
    moveSnake();
    drawBoard();
    drawSnake(snake, 'red')
}
