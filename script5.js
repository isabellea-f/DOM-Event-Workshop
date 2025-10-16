const bgButton = document.createElement("button");
const textColorButton = document.createElement("button");
const changeButton = document.createElement("button");
const text = document.querySelector("p");

document.body.appendChild(bgButton);
document.body.appendChild(textColorButton);
document.body.appendChild(changeButton);

bgButton.textContent = "Ändra bakgrundsfärg";
textColorButton.textContent = "Ändra textfärg";
changeButton.textContent = "Byt innehåll";

bgButton.addEventListener("click", () => {
  document.body.style.backgroundColor = "#a5bacfff";
});

textColorButton.addEventListener("click", () => {
  text.style.color = "#657292ff";
});

changeButton.addEventListener("click", () => {
  text.textContent = "Hej på dig";
});
