
import { createBoard } from "./script/createBoard.js";


 const button = document.querySelector(".board__button");

button.addEventListener("click",(event) =>{
  event.preventDefault();
 const input = document.querySelector(".board__input");
let columns = input.value;
  let count ;
 if (columns >= 2 && columns <= 6 && columns % 2 == 0){
  count = columns * columns;
  createBoard(columns , count);
}else{
  alert("Напишите четное число (от 2 до 6)");
  return;
}

});