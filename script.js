
function updateClock() {
    const clock = document.getElementById("clock");
    const now = new Date();
    const hours=now.getHours();
    const minutes=now.getMinutes();
    const seconds=now.getSeconds();
    let ampm = hours >= 12 ? "PM" : "AM";
    let hour = hours % 12;
    hour = hour ? hour : 12;
    clock.innerHTML = `${String(hour).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")} <span class="ampm">${ampm}</span>`;
    console.log(now);
}

updateClock();

setInterval(updateClock, 1000);
