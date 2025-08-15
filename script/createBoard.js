import { startTimer } from "./timer.js";
import { createIconsArray } from "./card.js";
import { createCard } from "./card.js";



export const gmboard = document.querySelector(".board"); 


 export function createBoard(columns , count){ //
   gmboard.textContent = ""; 
   startTimer();
   
   const template = document.querySelector("#gameTableTemplate");
   const clone = template.content.cloneNode(true);
   const div = clone.querySelector(".table");
   const again = clone.querySelector(".table__button");
   const icons = createIconsArray(count);
   icons.forEach((icon) => {
    div.append(createCard(icon));//
 });
   div.style.display = 'grid';
   div.style.gridTemplateColumns = `repeat(${columns}, 1fr)`;
  div.style.gridTemplateRows = `repeat(${columns}, 1fr)`;
  div.style.gridGap = '10px';




 

gmboard.append(div);

again.style =  `
    grid-template-columns: repeat(${columns}, 1fr);   
  `;

  again.addEventListener("click" , ()=>{
      location.reload();
    });


gmboard.after(again);
}
    
