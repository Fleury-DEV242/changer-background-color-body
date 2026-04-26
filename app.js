const redButton = document.querySelector(".btn-1");
const greenButton = document.querySelector(".btn-2");
const yellowButton = document.querySelector(".btn-3");

console.log(redButton.style.backgroundColor);

redButton.addEventListener("click", (e) => {
    console.log(e.target);
    
    document.body.style.backgroundColor = redButton.style.backgroundColor;
});
greenButton.addEventListener("click", () => {
    document.body.style.backgroundColor = greenButton.style.backgroundColor;
});
yellowButton.addEventListener("click", () => {
    document.body.style.backgroundColor = yellowButton.style.backgroundColor;
});