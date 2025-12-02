// AWS Amplify Configuration
// TODO: Replace these with your actual AWS Cognito and API Gateway values
// Your backend team will provide these values once they set up AWS Cognito and API Gateway

// Check if AWS Cognito is configured (has real values, not placeholders)
const AWS_USER_POOL_ID = 'YOUR_USER_POOL_ID';
const AWS_CLIENT_ID = 'YOUR_CLIENT_ID';
const isAwsConfigured = AWS_USER_POOL_ID !== 'YOUR_USER_POOL_ID' && 
                        AWS_CLIENT_ID !== 'YOUR_CLIENT_ID';

// Use mock authentication if AWS is not configured
const USE_MOCK_AUTH = !isAwsConfigured;

// Make USE_MOCK_AUTH globally available
window.USE_MOCK_AUTH = USE_MOCK_AUTH;

if (USE_MOCK_AUTH) {
    console.log('🔧 Using mock authentication for local testing');
    console.log('💡 You can register a new account or use any email/password to test');
    // Don't configure Amplify if using mock auth
} else {
    const awsConfig = {
        Auth: {
            region: 'af-south-1', // Change to your AWS region
            userPoolId: AWS_USER_POOL_ID,
            userPoolWebClientId: AWS_CLIENT_ID,
            identityPoolId: 'YOUR_IDENTITY_POOL_ID', // Optional: if using Identity Pool
        },
        API: {
            endpoints: [
                {
                    name: 'StorageAPI',
                    endpoint: 'YOUR_API_GATEWAY_URL', // Replace with your API Gateway endpoint
                    region: 'af-south-1', // Change to your AWS region
                }
            ]
        }
    };

    // Initialize Amplify only if configured
    if (typeof Amplify !== 'undefined') {
        Amplify.configure(awsConfig);
    }
}

// API Base URL - Your backend team will provide this
const API_BASE_URL = 'YOUR_API_GATEWAY_URL'; // e.g., 'https://abc123.execute-api.af-south-1.amazonaws.com/prod'




