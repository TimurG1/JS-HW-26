const input = document.querySelector(".slider__input")
const image = document.querySelector(".slider__image");
input.addEventListener("input", _.debounce(onInputInput, 300))
function onInputInput(e) {
    image.style.width = `${e.target.value}%`
}

const box = document.getElementById("box")

document.addEventListener("mousemove", _.debounce(onWindowMousemove, 100))
function onWindowMousemove (e) {
    box.style.left = `${e.clientX}px`;
    box.style.top = `${e.clientY}px`;
}