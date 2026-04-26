const redButton = document.querySelector(".btn-1");
const greenButton = document.querySelector(".btn-2");
const yellowButton = document.querySelector(".btn-3");

function changeBackgroundColor(e) {
    const body = document.querySelector("body");
    const ElementClicked = e.target;

    body.style.backgroundColor = ElementClicked.style.backgroundColor;
};

redButton.addEventListener("click", changeBackgroundColor);
greenButton.addEventListener("click", changeBackgroundColor);
yellowButton.addEventListener("click", changeBackgroundColor);