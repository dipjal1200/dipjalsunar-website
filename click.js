// 1. Select the Elements
const myButton = document.getElementById('btn');
const displayArea = document.getElementById('display-area');

// 2. making the variable to store count
let count = 0;

// 3. gives the event to button
myButton.addEventListener('click', function() {
    // increasing count
    count++;

    // count increase in the div as a h2
    displayArea.innerHTML = `<h2>Count: ${count}</h2>`;
});

function openPage() {
    window.location.href = "404.html";
}