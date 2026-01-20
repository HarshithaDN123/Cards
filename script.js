function greet() {
    alert('This is an Alert message');
}

//using arrow function 
const btn = document.getElementById('btn');
btn.addEventListener('click', () => {  //we must write what event and what event will be performed using function
    alert('This is an alert message');
})

//using functions 
// const btn = document.getElementById('btn');
// btn.addEventListener('click', function() {
//     alert('This is an alert message');
// })


let count = 0;
//use methods to fetch 
function Increment() {
    count ++;
    document.querySelector('#count').innerText = count; //we displaying count 
}

function Decrement() {
    count --;
    document.querySelector('#count').innerText = count;//innerText to update text 
}


//dynamic change bg color, by defining rgb values i can change colors, we use module called random() -> it generates pseudo(not present, but generate numbers ) random numbers, we need numbers so use Math.module numPy which is used  for scientific computations 
function changebg() {
    //random - pseudo random numbers (0-1) - decimal
    let r = Math.trunc(Math.random() *256);
    let g = Math.trunc(Math.random() *256);
    let b = Math.trunc(Math.arandom() *256);

    const body = document.querySelector('body');
    body.style.cssText = `background-color: rgb(${r} ${g} ${b})`;

    const h2 = document.querySelector('h2')
    h2.innerHTML = `RGB: (${r} ${g} ${b})`;
}
