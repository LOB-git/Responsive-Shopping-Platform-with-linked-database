document.getElementById('signup-form').addEventListener('submit', async (event) => {
    // Prevent the default form submission which reloads the page
    event.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const messageDiv = document.getElementById('message');

    try {
        const response = await fetch('/api/signup', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        });

        const result = await response.json();

        if (response.ok) {
            messageDiv.textContent = 'Signup successful! You can now log in.';
            messageDiv.className = 'alert alert-success';
        } else {
            messageDiv.textContent = `Error: ${result.message}`;
            messageDiv.className = 'alert alert-danger';
        }
    } catch (error) {
        messageDiv.textContent = 'An unexpected error occurred. Please try again.';
        messageDiv.className = 'alert alert-danger';
    }
    messageDiv.classList.remove('d-none');
});