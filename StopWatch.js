const display =
document.getElementById("display");

const startBtn =
document.getElementById("startBtn");

const pauseBtn =
document.getElementById("pauseBtn");

const resetBtn =
document.getElementById("resetBtn");

const lapBtn =
document.getElementById("lapBtn");

const laps =
document.getElementById("laps");

let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let running = false;

function updateDisplay(){

    let time =
    elapsedTime;

    let hours =
    Math.floor(time / 3600000);

    time %= 3600000;

    let minutes =
    Math.floor(time / 60000);

    time %= 60000;

    let seconds =
    Math.floor(time / 1000);

    let milliseconds =
    time % 1000;

    display.textContent =
    `${String(hours).padStart(2,"0")}:` +
    `${String(minutes).padStart(2,"0")}:` +
    `${String(seconds).padStart(2,"0")}:` +
    `${String(milliseconds).padStart(3,"0")}`;
}

startBtn.addEventListener("click",()=>{

    if(running) return;

    running = true;

    startTime =
    Date.now() - elapsedTime;

    timerInterval =
    setInterval(()=>{

        elapsedTime =
        Date.now() - startTime;

        updateDisplay();

    },10);

});

pauseBtn.addEventListener("click",()=>{

    running = false;

    clearInterval(timerInterval);

});

resetBtn.addEventListener("click",()=>{

    running = false;

    clearInterval(timerInterval);

    elapsedTime = 0;

    updateDisplay();

    laps.innerHTML = "";

});

lapBtn.addEventListener("click",()=>{

    if(!running) return;

    const li =
    document.createElement("li");

    li.textContent =
    `Lap ${laps.children.length + 1}
    - ${display.textContent}`;

    laps.prepend(li);

});

updateDisplay();