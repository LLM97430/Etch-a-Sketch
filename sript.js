const numberButton = document.querySelector("#square-per-side-number");
const container = document.querySelector("#container");
let opacity = 0;

function randomColor() {
   return (Math.floor(Math.random()*256));
}

randomColor();

container.addEventListener("mouseover", (e) => { //This functions only changes the background color of the container's squares. 
   if(e.target.className==="square") { //I don't want every divs to change their background color
      opacity = opacity+10;
      e.target.style.backgroundColor = `rgb(${randomColor()}, ${randomColor()}, ${randomColor()})`;
      e.target.style.opacity = `${opacity}%`;                                       
   };
});

function createGrid(size) {
   container.innerHTML = "";

   for (let i= 0; i<size; i++) {
      let squareColumns = document.createElement("div");
      squareColumns.classList.add("square-columns");
      container.appendChild(squareColumns);
      for (let j=0; j<size; j++) {
         let square = document.createElement("div");
         square.classList.add("square");
         squareColumns.appendChild(square);
      }
   };
}

numberButton.addEventListener("click", (size) => {
   size = prompt("How many squares do you want per line ? Max I can do is 100...");
   (size>100) ? alert("I said max is 100! Try again.") : createGrid(size);
   });