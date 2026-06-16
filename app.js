let ms = 0;
let seconds = 0;
let minutes = 0;
let hours = 0;

let timer = null;

let display = document.querySelector(".timer-display");
let laps = document.querySelector(".laps");

document.getElementById("startTimer").addEventListener("click", start);
document.getElementById("pauseTimer").addEventListener("click", pause);
document.getElementById("resetTimer").addEventListener("click", reset);
document.getElementById("restartTimer").addEventListener("click", restart);
document.getElementById("lap").addEventListener("click", lap);
document.getElementById("resetLap").addEventListener("click", resetLap);

function start() {
    if (timer !== null) {
        clearInterval(timer);
    }

    timer = setInterval(stopwatch, 10);
}

function pause() {
    clearInterval(timer);
}

function reset() {
    clearInterval(timer);

    ms = 0;
    seconds = 0;
    minutes = 0;
    hours = 0;

    display.innerHTML = "00 : 00 : 00 : 00";
}

function restart() {
    reset();
    start();
}

function lap() {
    if (timer !== null) {
        let li = document.createElement("li");
        li.innerHTML = display.innerHTML;
        laps.appendChild(li);
    }
}

function resetLap() {
    laps.innerHTML = "";
}

function stopwatch() {
    ms++;

    if (ms == 100) {
        ms = 0;
        seconds++;
    }

    if (seconds == 60) {
        seconds = 0;
        minutes++;
    }

    if (minutes == 60) {
        minutes = 0;
        hours++;
    }

    let h = hours < 10 ? "0" + hours : hours;
    let m = minutes < 10 ? "0" + minutes : minutes;
    let s = seconds < 10 ? "0" + seconds : seconds;
    let milli = ms < 10 ? "0" + ms : ms;

    display.innerHTML = `${h} : ${m} : ${s} : ${milli}`;
}