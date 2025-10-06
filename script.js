const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const grid = 20; // size of each cell
let count = 0;
let snake = [{x: 160, y: 160}];
let dx = grid;
let dy = 0;
let food = {x: 0, y: 0};

function getRandomFood() {
    food.x = Math.floor(Math.random() * 20) * grid;
    food.y = Math.floor(Math.random() * 20) * grid;
}
getRandomFood();

function gameLoop() {
    requestAnimationFrame(gameLoop);

    if (++count < 10) return; // ধীরে করার জন্য 4 থেকে 10 করা হলো
    count = 0;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // move snake
    let head = {x: snake[0].x + dx, y: snake[0].y + dy};
    snake.unshift(head);

    // eat food
    if (head.x === food.x && head.y === food.y) {
        getRandomFood();
    } else {
        snake.pop();
    }

    // draw food
    ctx.fillStyle = "#ff4757";
    ctx.fillRect(food.x, food.y, grid-1, grid-1);

    // draw snake
    ctx.fillStyle = "#00ff7f";
    snake.forEach((segment, index) => {
        ctx.fillRect(segment.x, segment.y, grid-1, grid-1);
        if (index !== 0 && segment.x === head.x && segment.y === head.y) {
            alert("Game Over! Score: " + (snake.length-1));
            snake = [{x: 160, y: 160}];
            dx = grid;
            dy = 0;
        }
    });

    // wall collision
    if (head.x < 0 || head.x >= canvas.width || head.y < 0 || head.y >= canvas.height) {
        alert("Game Over! Score: " + (snake.length-1));
        snake = [{x: 160, y: 160}];
        dx = grid;
        dy = 0;
    }
}

// controls
document.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft" && dx === 0) { dx = -grid; dy = 0; }
    if (e.key === "ArrowRight" && dx === 0) { dx = grid; dy = 0; }
    if (e.key === "ArrowUp" && dy === 0) { dx = 0; dy = -grid; }
    if (e.key === "ArrowDown" && dy === 0) { dx = 0; dy = grid; }
});

requestAnimationFrame(gameLoop);
