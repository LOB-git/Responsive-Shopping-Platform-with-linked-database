document.addEventListener('DOMContentLoaded', () => {
    const authLinksContainer = document.getElementById('auth-links');
    
    // Only run the logic if the auth-links container exists on the page
    if (authLinksContainer) {
        const userEmail = localStorage.getItem('userEmail');
    
        if (userEmail) {
            // User is logged in
            authLinksContainer.innerHTML = `
                <span class="navbar-text me-3">Welcome, ${userEmail}</span>
                <a href="#" id="logout-link" class="nav-link me-3">Log Out</a>
                <a href="cart.html" class="nav-link me-3"><i class="bi bi-cart fs-5"></i></a>
                <button id="darkModeToggle" class="btn btn-outline-secondary btn-sm"><i class="bi bi-moon-stars-fill"></i></button>
            `;
    
            const logoutLink = document.getElementById('logout-link');
            if (logoutLink) {
                logoutLink.addEventListener('click', (e) => {
                    e.preventDefault();
                    localStorage.removeItem('userEmail'); // Clear user session
                    window.location.href = '/login.html'; // Redirect to login page
                });
            }
        }
        // If userEmail is not found, the default HTML from the file remains, showing "Log In" and "Sign Up"
    }
});