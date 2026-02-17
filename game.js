const car1 = document.getElementById("car1");
const car2 = document.getElementById("car2");
const countdown = document.getElementById("countdown");
const winner = document.getElementById("winner");

const startSound = document.getElementById("startSound");
const winSound = document.getElementById("winSound");

let car1Pos = 20;
let car2Pos = 20;
let canDrive = false;

const finishLine = 460;
let speed = 15;

/* Загружаем выбранные машины */
car1.innerText = localStorage.getItem("car1") || "🚗";
car2.innerText = localStorage.getItem("car2") || "🚙";

/* СТАРТ 3-2-1-GO */
function startGameCountdown() {
    let count = 3;
    countdown.innerText = count;

    const timer = setInterval(() => {
        count--;
        if (count > 0) countdown.innerText = count;
        else {
            clearInterval(timer);
            countdown.innerText = "GO!";
            startSound.play();
            canDrive = true;
            setTimeout(() => countdown.innerText = "ЖМИ!", 1000);
        }
    }, 1000);
}
startGameCountdown();

/* Препятствия */
const obstacles = [document.getElementById("obs1"), document.getElementById("obs2")];
obstacles.forEach(o => o.style.left = Math.random() * 260 + "px");

/* Отслеживание нажатых клавиш */
const keysPressed = {};
document.addEventListener("keydown", (e) => { keysPressed[e.key] = true; });
document.addEventListener("keyup", (e) => { keysPressed[e.key] = false; });

/* Главный игровой цикл */
function gameLoop() {
    if (canDrive && winner.innerText === "") {
        // Движение игроков
        if (keysPressed["w"] || keysPressed["W"]) {
            car1Pos += speed;
            car1.style.bottom = car1Pos + "px";
        }
        if (keysPressed["ArrowUp"]) {
            car2Pos += speed;
            car2.style.bottom = car2Pos + "px";
        }

        // Движение препятствий
        obstacles.forEach(o => {
            let b = parseInt(o.style.bottom);
            b -= 5;
            if (b < -60) {
                b = 520;
                o.style.left = Math.random() * 260 + "px";
            }
            o.style.bottom = b + "px";
        });

        checkWin();
        checkCollision();
    }

    requestAnimationFrame(gameLoop);
}
requestAnimationFrame(gameLoop);

/* Проверка победы */
function checkWin() {
    if (car1Pos >= finishLine) finish("🏆 Победил Игрок 1!");
    if (car2Pos >= finishLine) finish("🏆 Победил Игрок 2!");
}

/* Проверка столкновений */
function checkCollision() {
    const cars = [car1, car2];
    obstacles.forEach(obs => {
        cars.forEach(c => {
            const cRect = c.getBoundingClientRect();
            const oRect = obs.getBoundingClientRect();
            const overlapX = cRect.left < oRect.right && cRect.right > oRect.left;
            const overlapY = cRect.bottom > oRect.top && cRect.top < oRect.bottom;
            if (overlapX && overlapY) {
                canDrive = false;
                winner.innerText = "💥 Столкновение! Игра окончена!";
                winSound.play();
            }
        });
    });
}

/* Завершение игры */
function finish(text) {
    canDrive = false;
    winner.innerText = text;
    winSound.play();
}

/* Ускорение со временем */
setInterval(() => { if (canDrive) speed += 0.5; }, 2000);
