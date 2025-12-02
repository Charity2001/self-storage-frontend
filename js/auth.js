// Authentication helper functions using AWS Amplify or Mock Auth

// Mock Authentication System (for local testing)
const MockAuth = {
    get users() {
        try {
            const stored = localStorage.getItem('mockUsers');
            return stored ? JSON.parse(stored) : [];
        } catch (e) {
            console.error('Error reading mock users:', e);
            return [];
        }
    },
    set users(value) {
        try {
            localStorage.setItem('mockUsers', JSON.stringify(value));
        } catch (e) {
            console.error('Error saving mock users:', e);
        }
    },
    get currentUser() {
        try {
            const stored = localStorage.getItem('mockCurrentUser');
            return stored ? JSON.parse(stored) : null;
        } catch (e) {
            return null;
        }
    },
    set currentUser(value) {
        try {
            if (value) {
                localStorage.setItem('mockCurrentUser', JSON.stringify(value));
            } else {
                localStorage.removeItem('mockCurrentUser');
            }
        } catch (e) {
            console.error('Error saving current user:', e);
        }
    },
    
    signUp: function(username, password, attributes) {
        const users = this.users;
        // Check if user already exists
        if (users.find(u => u.username === username)) {
            throw new Error('User already exists');
        }
        
        // Create new user
        const newUser = {
            username: username,
            password: password, // In real app, this would be hashed
            attributes: attributes || {},
            createdAt: new Date().toISOString()
        };
        
        users.push(newUser);
        this.users = users; // Save to localStorage
        
        console.log('Mock user registered:', username);
        return { user: { username: username, attributes: attributes } };
    },
    
    signIn: function(username, password) {
        const users = this.users;
        const user = users.find(u => u.username === username && u.password === password);
        if (!user) {
            console.log('Login failed - user not found or wrong password');
            throw new Error('Invalid username or password');
        }
        
        const currentUser = {
            username: user.username,
            attributes: user.attributes
        };
        this.currentUser = currentUser; // Save to localStorage
        
        console.log('Mock login successful:', username);
        return { username: user.username, attributes: user.attributes };
    },
    
    signOut: function() {
        this.currentUser = null;
    },
    
    currentAuthenticatedUser: function() {
        const user = this.currentUser;
        if (user) {
            return Promise.resolve(user);
        }
        return Promise.reject(new Error('Not authenticated'));
    },
    
    currentSession: function() {
        const user = this.currentUser;
        if (!user) {
            return Promise.reject(new Error('Not authenticated'));
        }
        return Promise.resolve({
            getIdToken: function() {
                return {
                    getJwtToken: function() {
                        return 'mock-token-' + Date.now();
                    }
                };
            }
        });
    }
};

// Check if using mock auth (USE_MOCK_AUTH is set in config.js, or fallback to checking if Amplify is available)
function shouldUseMockAuth() {
    // First check window.USE_MOCK_AUTH (set in config.js)
    if (typeof window !== 'undefined' && window.USE_MOCK_AUTH === true) {
        return true;
    }
    if (typeof USE_MOCK_AUTH !== 'undefined' && USE_MOCK_AUTH) {
        return true;
    }
    // Fallback: use mock if Amplify is not available or not properly configured
    if (typeof Amplify === 'undefined') {
        return true;
    }
    // If Amplify exists but Auth is not available, use mock
    if (typeof Amplify !== 'undefined' && (!Amplify.Auth || !Amplify.Auth.signIn)) {
        return true;
    }
    return false;
}

// Check if user is authenticated
async function checkAuth() {
    try {
        if (shouldUseMockAuth()) {
            const user = await MockAuth.currentAuthenticatedUser();
            return user;
        } else {
        const user = await Amplify.Auth.currentAuthenticatedUser();
        return user;
        }
    } catch (error) {
        return null;
    }
}

// Get authentication token for API calls
async function getAuthToken() {
    try {
        if (shouldUseMockAuth()) {
            const session = await MockAuth.currentSession();
            return session.getIdToken().getJwtToken();
        } else {
        const session = await Amplify.Auth.currentSession();
        return session.getIdToken().getJwtToken();
        }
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
        if (shouldUseMockAuth()) {
            MockAuth.signOut();
        } else {
        await Amplify.Auth.signOut();
        }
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




