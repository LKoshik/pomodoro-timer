
// let pomodoroCount = 0;


let pomodoroCount = parseInt(localStorage.getItem('pomodoroStreak')) || 0;

const clearStreakbtn = document.getElementById("clearStreakbtn")
const modeDisplay = document.getElementById("modeDisplay")
const streakTracker = document.getElementById("streakTracker")
const start = document.getElementById("start")
const pause = document.getElementById("pause")
const reset = document.getElementById("reset")
const timer = document.getElementById("timer")
const currentTimeDisplay = document.getElementById("current-time");
const shortBreak = document.getElementById("sBreak")


let timeLeft = 1500;
let sBtime = 300;
let interval = null;

const updatetimer = () => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timer.innerHTML = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
}

const intialize = () => {

    streakTracker.textContent = `pomodoro: ${pomodoroCount}`;

    updatetimer();
    setButtonState("stopped");

    updateCurrentTime();
    setInterval(updateCurrentTime, 1000);

}



const setButtonState = (state) => {
    if (state === "running") {
        start.style.display = "none";
        pause.style.display = "inline-block";
        reset.style.display = "inline-block";
    }
    else if (state === "paused") {
        start.style.display = "inline-block";
        pause.style.display = "none";
        reset.style.display = "inline-block";
    }
    else if (state === "stopped") {
        start.style.display = "inline-block";
        pause.style.display = "none";
        reset.style.display = "none";
    }
}

const updateCurrentTime = () => {
    const now = new Date();

    const options = {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    };

    const timeString = now.toLocaleTimeString("en-US", options);
    currentTimeDisplay.textContent = timeString;
};

const clearStreak = () => {

    localStorage.removeItem(`pomodoroStreak`);

    pomodoroCount = 0;

    streakTracker.textContent = `Pomodoro: ${pomodoroCount}`;

    alert("Pomodoro streak has been reset to 0!");
};


const startTimer = () => {
    if (interval !== null) return;

    interval = setInterval(() => {
        timeLeft--;
        updatetimer();

        if (timeLeft <= 0) {
            clearInterval(interval);
            interval = null;
            alert("Session ended!! Want to start new session??");
            endSession();
        }
    }, 1000)

    setButtonState("running");
}

const pauseTimer = () => {
    if (interval !== null) {
        clearInterval(interval);
        interval = null;
        setButtonState("paused");
    }
}

const resetTimer = () => {
    clearInterval(interval);
    interval = null;
    timeLeft = 1500;
    updatetimer();
    setButtonState("stopped");
}



const endSession = () => {
    pomodoroCount++;
    localStorage.setItem('pomodoroStreak', pomodoroCount)
    streakTracker.textContent = `Pomodoro: ${pomodoroCount}`;

    timeLeft = 1500;
    updatetimer();

    setButtonState("stopped");
}




start.addEventListener("click", startTimer);
pause.addEventListener("click", pauseTimer);
reset.addEventListener("click", resetTimer);
document.addEventListener("DOMContentLoaded", intialize);
clearStreakbtn.addEventListener("click", clearStreak);