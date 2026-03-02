const textInput = document.querySelector('#name-input');
const textOutput = document.querySelector('#name-output');

textInput.addEventListener("input", (event) => {
    const value = event.currentTarget.value.trim();
    textOutput.textContent = value !== "" ? value : "Anonymous"; 
    });