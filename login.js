document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    // Only add the event listener if the login form exists on the page
    if (loginForm) {
        loginForm.addEventListener('submit', async (event) => {
            event.preventDefault();
 
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            const messageDiv = document.getElementById('loginMessage');
 
            try {
                const response = await fetch('/api/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ email, password }),
                });
 
                const result = await response.json();
 
                if (response.ok) {
                    messageDiv.textContent = result.message;
                    messageDiv.className = 'alert alert-success';
                    // Save user's email to localStorage
                    localStorage.setItem('userEmail', result.user.email);
                    // Redirect to homepage on successful login after a short delay
                    setTimeout(() => { window.location.href = '/'; }, 1500);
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
    }
});