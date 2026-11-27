const burger = document.querySelector('.burger');
const panel = document.querySelector('.burger-panel');
console.log(panel.getBoundingClientRect());

const overley = document.querySelector('.burger-overley')
const close = document.querySelector('.burger-close')

burger.onclick = function () {
    panel.classList.add('active')
    overley.classList.add('active')
}

function closeBurger() {
    panel.classList.remove('active')
    overley.classList.remove('active')
}

close.onclick = closeBurger
overley.onclick = closeBurger