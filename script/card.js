import { gmLogik } from "./gamelogic.js";



export function createCard(flippedIcon) {
    const cardTemplate = document.querySelector("#cardTemplate");
    const cloneCard = cardTemplate.content.cloneNode(true);
    const card = cloneCard.querySelector(".card");
    const icon = card.querySelector("#flippedIcon");
    
    icon.classList.add(`fa-${flippedIcon}`);
    card.addEventListener("click", gmLogik);
    return card;
}

export function createIconsArray(cell) {
    const arrays = ["compass", "cloud", "play", "bolt", "stop", "cogs", "atom", 
                   "basketball-ball", "arrows", "angle-left", "bars", "file", 
                   "filter", "gear", "folder", "folder-open", "shield", 
                   "scissors", "pen-clip"];
    
    let icons = arrays.slice(0, Math.floor(cell / 2));
    let duobleCards = dublicateElements(icons);
    return shuffleArray(duobleCards);
}

function dublicateElements(array) {
    const arr = []
    array.forEach((item) => {
    arr.push(item, item);
        
    });
    return arr;
}


function shuffleArray(array) {
  let currentIndex = array.length;

  while (currentIndex !== 0) {
    currentIndex--;
    const randomIndex = Math.floor(Math.random() * currentIndex);
    const temp = array[currentIndex];
    array[currentIndex] = array[randomIndex];
    array[randomIndex] = temp;
  };

  // Возвращаем массив
  return array;
}

