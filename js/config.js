// AWS Amplify Configuration
// TODO: Replace these with your actual AWS Cognito and API Gateway values
// Your backend team will provide these values once they set up AWS Cognito and API Gateway

const awsConfig = {
    Auth: {
        region: 'af-south-1', // Change to your AWS region
        userPoolId: 'YOUR_USER_POOL_ID', // Replace with your Cognito User Pool ID
        userPoolWebClientId: 'YOUR_CLIENT_ID', // Replace with your Cognito App Client ID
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

// Initialize Amplify
Amplify.configure(awsConfig);

// API Base URL - Your backend team will provide this
const API_BASE_URL = 'YOUR_API_GATEWAY_URL'; // e.g., 'https://abc123.execute-api.af-south-1.amazonaws.com/prod'

