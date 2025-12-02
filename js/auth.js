// Authentication helper functions using AWS Amplify

// Check if user is authenticated
async function checkAuth() {
    try {
        const user = await Amplify.Auth.currentAuthenticatedUser();
        return user;
    } catch (error) {
        return null;
    }
}

// Get authentication token for API calls
async function getAuthToken() {
    try {
        const session = await Amplify.Auth.currentSession();
        return session.getIdToken().getJwtToken();
    } catch (error) {
        console.error('Error getting auth token:', error);
        return null;
    }
}

// Redirect to login if not authenticated
async function requireAuth() {
    const user = await checkAuth();
    if (!user) {
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

// Logout function
async function logout() {
    try {
        await Amplify.Auth.signOut();
        window.location.href = 'login.html';
    } catch (error) {
        console.error('Error signing out:', error);
    }
}

// Initialize auth check on page load (for protected pages)
document.addEventListener('DOMContentLoaded', async () => {
    // Check if we're on a protected page (not login/register)
    const protectedPages = ['index.html', 'browse.html', 'booking.html', 'payment.html', 
                           'my-units.html', 'access-control.html', 'admin.html'];
    const currentPage = window.location.pathname.split('/').pop();
    
    if (protectedPages.includes(currentPage)) {
        const user = await checkAuth();
        if (!user && currentPage !== 'login.html' && currentPage !== 'register.html') {
            window.location.href = 'login.html';
        } else if (user) {
            // Update user name in navigation
            const userNameElements = document.querySelectorAll('#userName, #adminName');
            userNameElements.forEach(el => {
                if (el) {
                    el.textContent = user.attributes?.email || user.username || 'User';
                }
            });
        }
    }
    
    // Add logout button listeners
    const logoutButtons = document.querySelectorAll('#logoutBtn');
    logoutButtons.forEach(btn => {
        btn.addEventListener('click', logout);
    });
});

