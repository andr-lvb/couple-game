
 import { step } from "./gamelogic.js";

export let totalTime = 60 ;
 let intervalId = 0;
export function startTimer(){
    const st_time = document.querySelector(".state__time");
    // const st_steps = document.querySelector(".state__steps");
  
  intervalId = setInterval(() => {
    totalTime--;
    step();
    // st_steps.textContent = `Шаги: ${totalFlips} шагов`;
    st_time.textContent = `Время: ${totalTime} сек`;
  
    if (totalTime === 0) {
      clearInterval(intervalId);
      alert("время вышло!")
    }
  }, 1000);
  
}


export function stopTimer() {
    clearInterval(intervalId);
}

