let seconds = 0;
let timer;

function startStopwatch() {

    if (timer) return;

    timer = setInterval(() => {
        seconds++;

        let hrs = Math.floor(seconds / 3600);
        let mins = Math.floor((seconds % 3600) / 60);
        let secs = seconds % 60;

        document.getElementById("stopwatch").innerText =
            String(hrs).padStart(2, "0") + ":" +
            String(mins).padStart(2, "0") + ":" +
            String(secs).padStart(2, "0");

    }, 1000);
}

function pauseStopwatch() {
    clearInterval(timer);
    timer = null;
}
function resetStopwatch() {
    clearInterval(timer);
    timer = null;
    seconds = 0;

    document.getElementById("stopwatch").innerText = "00:00:00";
}