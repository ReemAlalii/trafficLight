let redLight = document.getElementById("red")
let greenLight = document.getElementById("yellow")
let yellowLight = document.getElementById("green")


const lights = [redLight, greenLight, yellowLight];

const color = ['red', 'yellow', 'green']

let index = 0;

function clearActive() {
    lights.forEach(light => light.classList.remove('active'))
}

function changeLight(ind) {
    clearActive();
    lights[ind].classList.add('active')
}

const interval = setInterval(() => {
    changeLight(index);
    setTimeout(() => {
        index = (index+1) % lights.length
    }, 2000)

}, 2000)

changeLight(index);





// let redLight = document.getElementById("red");
// let yellowLight = document.getElementById("yellow");
// let greenLight = document.getElementById("green");

// const lights = [redLight, yellowLight, greenLight];
// const colors = ['red', 'yellow', 'green'];

// let index = 0;

// function clearActive() {
//   lights.forEach(light => light.classList.remove('active'));
// }

// function changeLight(ind) {
//   clearActive();
//   lights[ind].classList.add('active');
// }

// const interval = setInterval(() => {
//   changeLight(index);
//   index = (index + 1) % lights.length;
// }, 2000);

// changeLight(index);




