const headerTwo = document.createElement("h2");
const weatherText = document.createElement("p");
const colorBox = document.createElement("div");

document.body.appendChild(headerTwo);
headerTwo.textContent = "Min rubrik för dagen";
headerTwo.style.color = "#1e3a8a";

const weather = "Det är soligt idag";

weatherText.textContent = weather;
weatherText.style.color = "#fef3c7";
headerTwo.appendChild(weatherText);

colorBox.textContent = "Det här är en färgad ruta";
colorBox.style.backgroundColor = "#10b981";
document.body.appendChild(colorBox);

weatherText.textContent = weather + " 16/10";
