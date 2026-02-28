const numberButton = document.querySelector("#square-per-side-number");
const container = document.querySelector("#container");
function colorGrid() {
   document.addEventListener("mouseover", (e) => { //I want to make sure the background color stays
      if(e.target.className==="square") { //I don't want every divs to change their background color
         e.target.setAttribute("style", "background: green;")
      };
   });
}

function displayGrid(squarePerLineNumber) {
   for (let i=0; i<squarePerLineNumber; i++) { //Using two for loops will give me 16*16 squares
      for(let j=0; j<squarePerLineNumber; j++) {
         const square = document.createElement("div");
         square.classList.add("square");
         container.appendChild(square);
      };
   };
}

function getGrid() {
   numberButton.addEventListener("click", () => {
      let squarePerLineNumber = prompt("How many squares do you want per line ? Max I can do is 100...");
      if (squarePerLineNumber>100) {
         alert("I said max is 100! Try again.")
      }
      else {
         if (!container.querySelector(".square")) {
            displayGrid(squarePerLineNumber);
            colorGrid();
         }
      };
   });
};

getGrid();