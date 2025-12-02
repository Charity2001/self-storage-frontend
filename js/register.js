// Registration page functionality

document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('registerForm');
    const errorMessage = document.getElementById('errorMessage');
    const successMessage = document.getElementById('successMessage');

    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        errorMessage.style.display = 'none';
        successMessage.style.display = 'none';

        const fullName = document.getElementById('fullName').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        // Validate passwords match
        if (password !== confirmPassword) {
            errorMessage.textContent = 'Passwords do not match!';
            errorMessage.style.display = 'block';
            return;
        }

        try {
            let signUpResponse;
            // Check if using mock auth
            const USE_MOCK = (typeof window !== 'undefined' && window.USE_MOCK_AUTH === true) ||
                            (typeof USE_MOCK_AUTH !== 'undefined' && USE_MOCK_AUTH) ||
                            (typeof Amplify === 'undefined' || (typeof Amplify !== 'undefined' && !Amplify.Auth));
            
            console.log('Registration attempt - Using mock auth:', USE_MOCK);
            
            if (USE_MOCK) {
                signUpResponse = MockAuth.signUp(email, password, {
                    email: email,
                    phone_number: phone,
                    name: fullName
                });
            } else {
                signUpResponse = await Amplify.Auth.signUp({
                    username: email,
                    password: password,
                    attributes: {
                        email: email,
                        phone_number: phone,
                        name: fullName
                    }
                });
            }

            console.log('Registration successful:', signUpResponse);
            
            successMessage.textContent = USE_MOCK 
                ? 'Account created successfully! You can now login.'
                : 'Account created! Please check your email to verify your account.';
            successMessage.style.display = 'block';
            
            // Redirect to login after 3 seconds
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 3000);
        } catch (error) {
            console.error('Registration error:', error);
            errorMessage.textContent = error.message || 'Registration failed. Please try again.';
            errorMessage.style.display = 'block';
        }
    });
});




