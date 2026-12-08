let pomodoro = document.getElementById("pomodoro-timer")
let short = document.getElementById("short-timer")
let long = document.getElementById("long-timer")
let timers = document.querySelectorAll(".timer-display")
let session = document.getElementById("pomodoro-session")
let shortBreak = document.getElementById("short-break")
let longBreak = document.getElementById("long-break")
let startBtn = document.getElementById("start")
let stopBtn = document.getElementById("stop")
let timerMsg = document.getElementById("timer-message")
let button = document.getElementById(".button")

let currentTimer = null
let myInterval = null

//Show deafult timer



function showDefaultTimer(){
    pomodoro.style.display = "block"
    short.style.display = "none"
    long.style.display = "none"
}

function hideAll(){
    timers.forEach((timer) => {
        timer.style.display = "none"
    })
}

function startTimer(timerDisplay){
    if(myInterval){
        clearInterval(myInterval)
    }
    
    MinuteDuration = timerDisplay.textContent.split(":")[0]
    SecondDuration = timerDisplay.textContent.split(":")[1]
    timerDuration = timerDisplay.textContent.split(":")[0]

    //let durationMilliseconds = MinuteDuration * 60 * 1000 + SecondDuration * 1000
    let durationMilliseconds = (MinuteDuration * 60 * 1000) + (SecondDuration * 1000)
    let endTimestamp = Date.now() + durationMilliseconds

    myInterval = setInterval(() =>{

        const timeRemaining = new Date(endTimestamp - Date.now())

        if(timeRemaining <= 0){
            clearInterval(myInterval)
            timerDisplay.textContent = "00:00"

            const alarm = new Audio("C:\\Users\\sukdt\\Github\\pomodoro_basic\\universfield-digital-alarm-clock-151927.mp3")
            alarm.play()

        }else{
            const minutes = Math.floor(timeRemaining / 60000)
            const seconds = ((timeRemaining % 60000) / 1000).toFixed(0)
            const formattedTime = `${minutes}:${seconds.toString().padStart(2, "0")}`
            timerDisplay.textContent = formattedTime
        }

    }, 1000)

}






session.addEventListener("click", () => {
    hideAll()

    pomodoro.style.display = "block"
    pomodoro.textContent = pomodoro.getAttribute("data-duration")
    session.classList.add("active")
    shortBreak.classList.remove("active")
    longBreak.classList.remove("active")
    currentTimer = pomodoro
})

shortBreak.addEventListener("click", () =>{
    hideAll()
    short.style.display = "block"
    short.textContent = short.getAttribute("data-duration")
    session.classList.remove("active")
    shortBreak.classList.add("active")
    longBreak.classList.remove("active")
    currentTimer = short

})

longBreak.addEventListener("click", () =>{
    hideAll()
    long.style.display = "block"
    long.textContent = long.getAttribute("data-duration")
    session.classList.remove('active')
    shortBreak.classList.remove("active")
    longBreak.classList.add("active")
    currentTimer = long

})

startBtn.addEventListener("click", () =>{

    if (currentTimer){
        startTimer(currentTimer)
        timerMsg.style.display = "none"
    }else{
        timerMsg.style.display = "block"
    }
})

stopBtn.addEventListener("click", () => {

    if(currentTimer){
        clearInterval(myInterval)
    }

})

timerMsg.style.display = "none"

showDefaultTimer()