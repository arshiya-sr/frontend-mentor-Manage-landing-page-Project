const form = document.querySelector('.login');
const input = document.querySelector('.login-input');
const errorMessage = document.querySelector('.error-message');

form.addEventListener('submit', function (event) {
    event.preventDefault();

    const value = input.value.trim();

    if (value === '') {
        showError('Please enter your email address');
        return;
    }

    if (!isValidEmail(value)) {
        showError('Please enter a valid email address');
        return;
    }

    clearError();
    form.reset();
    alert('Thanks! You are subscribed.');
});

function isValidEmail(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
}

function showError(message) {
    errorMessage.textContent = message;
    input.classList.add('input-error');
    input.setAttribute('aria-invalid', 'true');
}

function clearError() {
    errorMessage.textContent = '';
    input.classList.remove('input-error');
    input.setAttribute('aria-invalid', 'false');
}