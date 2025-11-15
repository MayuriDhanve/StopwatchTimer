
const timeDisplay = document.querySelector("#timeDisplay");
const startBtn = document.querySelector("#startBtn");
const pauseBtn = document.querySelector("#pauseBtn");
const resetBtn = document.querySelector("#resetBtn");

let startTime = 0;
let currentTime = 0;
let elapsedTime = 0;
let pausedTime = true;
let intervalId;
let hrs = 0;
let mins = 0;
let secs = 0;

startBtn.addEventListener("click",() => {
    if (pausedTime){
        pausedTime = false;
        startTime = Date.now() - elapsedTime
        intervalId = setInterval(updateTime,75);
    }

});

pauseBtn.addEventListener("click",() =>{
    if(!pausedTime){
        pausedTime = true;
     elapsedTime = Date.now() - startTime;
    clearInterval(intervalId)

    }

})

resetBtn.addEventListener("click",() =>{
    // clearInterval(intervalId)
    // startTime = 0,currentTime = 0,elapsedTime = 0,hrs = 0,mins = 0,secs = 0;
    //  timeDisplay.textContent = "00:00:00";
    location.reload(true);
})

function updateTime(){
    elapsedTime = Date.now() - startTime;
    secs = Math.floor((elapsedTime/1000) % 60);
    mins = Math.floor((elapsedTime/(1000 * 60)) % 60);
    hrs = Math.floor((elapsedTime /(1000 * 60 * 60)) % 60);

timeDisplay.textContent = `${hrs.toString().padStart(2,'0')}:${mins.toString().padStart(2,'0')}:${secs.toString().padStart(2,'0')}`;

}

