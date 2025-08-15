import { totalTime } from './timer.js';
import { stopTimer } from './timer.js';
import { generateConfetti } from './confetti.js';
let gameOver = false;
const  confettiArray  = generateConfetti(150);
const st_steps = document.querySelector(".state__steps");
export let totalFlips = 0;

export const couple = {
  first: null,
  firstClickable: true,
  second: null,
  secondClickable: true
};

export function step() {
  st_steps.textContent = `Шаги: ${totalFlips} шагов`;
};

export function gmLogik(event){
  const card = event.currentTarget;
  if(card.classList.contains("successfully"))return;
  if(totalTime === 0 )return;
  if(gameOver)return;
  // Если обе карточки не кликабельны, ничего не делаем
  if (!couple.firstClickable && !couple.secondClickable) {// если  кликнута  первая карта то есть firstClickable   false и 2 аналогично то мы не можем выполнить код дальше и юзаем ретурн и выходим из кода  если одно из значений или все true  тогда мы пропускаем ретурн и идем дальше 
    return;
  }
  
  if(card.classList.contains("flip"))return;
  card.classList.add('flip');
  
  
    
    
  // Проверяем, кликнута ли первая карточка
  if (couple.first === null) {
    // Если нет, то сохраняем на нее ссылку и считаем кликнутой
    totalFlips++;
    step();
    couple.first = card;
    couple.firstClickable = false;
  } else if (couple.second === null && couple.first !== card) {//проверяем кликнута ли 2 карточка и проперяем что бы игро не кликнул на 2 еще раз
    // Если да, то проверяем, кликнута ли вторая карточка и не является ли вторая карточка той же самой карточкой, что и первая, и если нет, то сохраняем ссылку на эту карточку и считаем ее кликнутой
    couple.second = card;
    couple.secondClickable = false;
    totalFlips++;
    step();
  }
  
  // Если какой-либо карточки не кликнуто, ничего не делаем
  if (couple.first === null || couple.second === null) return; 
  
  // Сравниваем классы двух карточек и сохраняем логический результат в переменную (это для повышения читабельности)
  const isEqual = couple.first.firstElementChild.classList[2] === couple.second.firstElementChild.classList[2];// тут мы сравниваем flipped-icon fa вот этот третий элемент fa  он дается ниже
  
  // Если классы одинаковы
  if (isEqual) {
    setTimeout(() => {
      // То перекрашиваем их в зеленый с задержкой в 1 секунду
      couple.first.classList.add('successfully'); // тут я хз почему мы дововляем класс в  couple 
      couple.second.classList.add('successfully');
  
      
      // Сбрасываем все ссылки и состояния
      
      refresh();
    }, 490);
} else {
  setTimeout(() => {
    // Иначе переворачиваем карточки обратно с задержкой в 1 секунду
    couple.first.classList.remove('flip');
    couple.second.classList.remove('flip');
    
    // Сбрасываем все ссылки и состояния
    refresh();
  }, 500);
}




// Функция сброса ссылок и состояний
function refresh() {
  couple.first = null;
  couple.second = null;
  couple.firstClickable = true;
  couple.secondClickable = true;
}
isWin();
}



function isWin() {
  const gameTable = document.querySelector('.table');
  if (Array.from(gameTable.children).every((card) => card.classList.contains('flip'))) {
    setTimeout(() => {
      gameOver = true;
      stopTimer()
      startConfetti();
      alert(`Ты победил за: ${ 60- totalTime } cек и ${totalFlips} шагов!`);
    }, 900)
  }
}

function startConfetti() {
  const confettiElement = document.querySelector('.confetti');
  confettiArray.forEach((item) => {
    confettiElement.append(item);
  });
};