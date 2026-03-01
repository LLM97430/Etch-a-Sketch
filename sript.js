const numberButton = document.querySelector("#square-per-side-number");
const container = document.querySelector("#container");

container.addEventListener("mouseover", (e) => { //I want to make sure the background color stays
   if(e.target.className==="square") { //I don't want every divs to change their background color
      e.target.setAttribute("style", "background: green;")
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
   colorGrid();   
}

numberButton.addEventListener("click", (size) => {
   size = prompt("How many squares do you want per line ? Max I can do is 100...");
   (size>100) ? alert("I said max is 100! Try again.") : createGrid(size);
   });