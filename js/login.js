// Login page functionality

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const errorMessage = document.getElementById('errorMessage');

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        errorMessage.style.display = 'none';

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        try {
            // Always use mock auth for now since AWS is not configured
            // Check if using mock auth - check window.USE_MOCK_AUTH first, then fallback
            const USE_MOCK = (typeof window !== 'undefined' && window.USE_MOCK_AUTH === true) ||
                            (typeof USE_MOCK_AUTH !== 'undefined' && USE_MOCK_AUTH) ||
                            (typeof Amplify === 'undefined' || (typeof Amplify !== 'undefined' && (!Amplify.Auth || !Amplify.Auth.signIn)));
            
            console.log('Login attempt - Using mock auth:', USE_MOCK);
            console.log('Email:', email);
            
            if (USE_MOCK) {
                // Use mock authentication
                if (typeof MockAuth === 'undefined') {
                    throw new Error('Mock authentication not available. Please refresh the page.');
                }
                const user = MockAuth.signIn(email, password);
                console.log('Mock login successful:', user);
                
                // Redirect to dashboard
                window.location.href = 'index.html';
            } else {
                // Use AWS Amplify (only if properly configured)
                try {
                    const user = await Amplify.Auth.signIn(email, password);
                    console.log('AWS login successful:', user);
                    window.location.href = 'index.html';
                } catch (awsError) {
                    console.error('AWS login error:', awsError);
                    // If AWS fails, try falling back to mock auth
                    console.log('Falling back to mock auth...');
                    const user = MockAuth.signIn(email, password);
                    console.log('Mock login successful (fallback):', user);
                    window.location.href = 'index.html';
                }
            }
        } catch (error) {
            console.error('Login error:', error);
            errorMessage.textContent = error.message || 'Login failed. Please check your credentials.';
            errorMessage.style.display = 'block';
            
            // Helpful message for debugging
            if (error.message.includes('Invalid username or password')) {
                errorMessage.textContent += ' Make sure you have registered an account first.';
            }
        }
    });

    // Forgot password
    const forgotPasswordLink = document.getElementById('forgotPassword');
    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', async (e) => {
            e.preventDefault();
            const email = prompt('Enter your email to reset password:');
            if (email) {
                try {
                    await Amplify.Auth.forgotPassword(email);
                    alert('Password reset code sent to your email!');
                } catch (error) {
                    alert('Error: ' + error.message);
                }
            }
        });
    }
});




