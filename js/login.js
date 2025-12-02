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
            const user = await Amplify.Auth.signIn(email, password);
            console.log('Login successful:', user);
            
            // Redirect to dashboard
            window.location.href = 'index.html';
        } catch (error) {
            console.error('Login error:', error);
            errorMessage.textContent = error.message || 'Login failed. Please check your credentials.';
            errorMessage.style.display = 'block';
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

