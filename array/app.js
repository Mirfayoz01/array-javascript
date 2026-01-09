// const elForm = document.querySelector('.form')
// const elTitle = document.querySelector('.title')
// const elInput = document.querySelector('.input')

// let arr = []

// elForm.addEventListener('submit', (event) => {
//     event.preventDefault();


//     if (elInput.value.trim() == "") return;


//     arr.push(elInput.value)
//     elTitle.innerHTML = arr;
//     elInput.value = ""
// })


const elForm = document.querySelector('.form')
const elInputFront = document.querySelector('.input_front')
const elInputBack = document.querySelector('.input_back')
const elBtn = document.querySelector('.btn')
const elBtnFront = document.querySelector('.btn_front')
const elBtnBack = document.querySelector('.btn_back')
const elTitle = document.querySelector('.title')

let arr = []

elForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (elInput.value.trim() == "" , elInput2.value.trim() == "") return;

    arr.unshift(elInput.value)
    arr.push(elInput2.value)
    elTitle.innerHTML = arr;
    elInput.value = ""
    elInput2.value = ""
})
elFremove.addEventListener("click", () => {
    arr.shift()
    elTitle.innerHTML = arr;
})

elBremove.addEventListener("click", () => {
    arr.pop()
    elTitle.innerHTML = arr;
})
