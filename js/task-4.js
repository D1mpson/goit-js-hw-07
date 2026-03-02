const formElement = document.querySelector('.login-form');

formElement.addEventListener("submit", eventSubmit);

function eventSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const emailInput = form.elements.email.value.trim();
    const passwordInput = form.elements.password.value.trim();

    if (emailInput === "" || passwordInput === "") {
        alert('All form fields must be filled in');
        return;
    }

    const userInfo = { emailInput, passwordInput };

    console.log(userInfo);
    form.reset();
}