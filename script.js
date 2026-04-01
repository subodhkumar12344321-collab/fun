const button = document.getElementById("revealBtn");
const result = document.getElementById("result");

let attempts = 0;

button.addEventListener("mouseover", () => {

if(attempts < 6){

const x = Math.random() * window.innerWidth * 0.7;
const y = Math.random() * window.innerHeight * 0.7;

button.style.position = "absolute";
button.style.left = x + "px";
button.style.top = y + "px";

attempts++;

}else{

button.style.position = "static";

}

});

button.addEventListener("click", () => {

result.innerHTML = "😂 April Fool Shalu! Nobody has a crush. Gotcha!";

});