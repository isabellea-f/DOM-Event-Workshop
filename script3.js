const titleButton = document.createElement("button");
const textButton = document.createElement("button");
const colorButton = document.createElement("button");

const headerOne = document.querySelector("h1");
const paragraph = document.querySelector("p");

document.body.appendChild(titleButton);
document.body.appendChild(textButton);
document.body.appendChild(colorButton);

titleButton.textContent = "Byt rubrik";
textButton.textContent = "Ändra paragraf";
colorButton.textContent = "Byt färg på rubrik";

titleButton.addEventListener("click", () => {
  headerOne.textContent = "Ny rubrik - nu händer det saker";
});

textButton.addEventListener("click", () => {
  paragraph.textContent = "JavaScript är kul";
});
colorButton.addEventListener("click", () => {
  headerOne.style.color = "#dc2626";
});
