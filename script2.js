//Byta bakgrundsfärg
const colorButton = document.createElement("button");
colorButton.textContent = "Byt bakgrundsfärg";
document.body.appendChild(colorButton);

colorButton.addEventListener("click", () => {
  document.body.style.backgroundColor = "#e0f2fe";
});

//Lägg till text
const textButton = document.createElement("button");
textButton.textContent = "Lägg till stycke";
document.body.appendChild(textButton);

textButton.addEventListener("click", () => {
  const addText = document.createElement("p");
  addText.textContent = "Jag sov 7 timmar";
  document.body.appendChild(addText);
});

//Ta bort text
const removeButton = document.createElement("button");
removeButton.textContent = "Ta bort senaste stycke";
document.body.appendChild(removeButton);

removeButton.addEventListener("click", () => {
  const lastText = document.querySelector("p:last-of-type");
  if (lastText) lastText.remove();
});

const headerOne = document.querySelector("h1");
headerOne.textContent = "Isabelle";
