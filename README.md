# Self-Storage Solution - Frontend Application

## 📋 Overview

This is the frontend web application for the Self-Storage Solution capstone project. It provides a user-friendly interface for customers to browse, book, and manage self-storage units, and for admin staff to manage facilities.

## 🎯 Your Responsibilities (Wireframe & Frontend)

As the frontend developer, you are responsible for:

1. **Wireframes** ✅ - Visual designs of all screens (already created)
2. **Frontend Code** ✅ - This web application
3. **Frontend Deployment** - Deploying the app to AWS S3 + CloudFront (or Vercel for testing)

## 📁 Project Structure

```
self-storage-app/
├── index.html          # Dashboard/Home page
├── login.html          # Login page
├── register.html       # Registration page
├── browse.html         # Browse facilities
├── booking.html        # Book a storage unit
├── payment.html        # Payment and billing
├── my-units.html       # View and manage rentals
├── access-control.html # Unlock units and share access
├── admin.html          # Admin dashboard
├── css/
│   └── style.css      # All styling
├── js/
│   ├── config.js      # AWS Amplify configuration
│   ├── auth.js        # Authentication functions
│   ├── api.js         # API helper functions
│   ├── login.js       # Login page logic
│   ├── register.js    # Registration logic
│   ├── dashboard.js   # Dashboard functionality
│   ├── browse.js      # Browse facilities logic
│   ├── booking.js      # Booking logic
│   ├── payment.js     # Payment logic
│   ├── my-units.js    # My units page logic
│   ├── access-control.js # Access control logic
│   └── admin.js       # Admin page logic
└── README.md          # This file
```

## 🚀 Getting Started

### Prerequisites

- A web browser (Chrome, Firefox, Safari, Edge)
- Your backend team must have:
  - AWS Cognito User Pool set up
  - API Gateway endpoints created
  - Backend API deployed

### Setup Instructions

1. **Get Configuration from Your Backend Team**

   Your backend team needs to provide you with:
   - Cognito User Pool ID
   - Cognito App Client ID
   - API Gateway endpoint URL
   - AWS Region (e.g., `af-south-1`)

2. **Update Configuration**

   Open `js/config.js` and replace the placeholder values:

   ```javascript
   const awsConfig = {
       Auth: {
           region: 'af-south-1', // Your AWS region
           userPoolId: 'YOUR_USER_POOL_ID', // From backend team
           userPoolWebClientId: 'YOUR_CLIENT_ID', // From backend team
       },
       API: {
           endpoints: [{
               name: 'StorageAPI',
               endpoint: 'YOUR_API_GATEWAY_URL', // From backend team
               region: 'af-south-1',
           }]
       }
   };
   
   const API_BASE_URL = 'YOUR_API_GATEWAY_URL';
   ```

3. **Test Locally**

   You can test the app locally using a simple HTTP server:

   ```bash
   # Using Python 3
   python3 -m http.server 8000
   
   # Or using Node.js (if you have it)
   npx http-server
   ```

   Then open `http://localhost:8000` in your browser.

## 📱 Features Implemented

### Customer Features
- ✅ User registration and login (AWS Cognito)
- ✅ Browse storage facilities
- ✅ View available units by size
- ✅ Book storage units with flexible duration
- ✅ Payment method management (Card, EFT)
- ✅ Billing options (Pre-pay, Monthly, Yearly)
- ✅ Discount code application
- ✅ Unlock units via app
- ✅ Share access to units (permanent/temporary)
- ✅ View active rentals
- ✅ Cancel rentals
- ✅ Notification settings

### Admin Features
- ✅ View all units by facility
- ✅ Filter units by status (Available, Reserved, Cancelling, Problem, Unavailable)
- ✅ Change unit status
- ✅ Search units
- ✅ View customer information

## 🔌 API Integration

The frontend communicates with your backend API through the functions in `js/api.js`. The backend team needs to implement these endpoints:

### Required API Endpoints

**Authentication** (handled by AWS Cognito)
- Registration
- Login
- Logout

**Facilities & Units**
- `GET /facilities` - List all facilities
- `GET /facilities/{id}` - Get facility details
- `GET /facilities/{id}/units` - Get units for a facility
- `GET /units/{id}` - Get unit details

**Bookings**
- `POST /bookings` - Create a booking
- `GET /bookings` - Get user's bookings
- `GET /bookings/{id}` - Get booking details
- `DELETE /bookings/{id}` - Cancel booking

**Payment**
- `GET /payment-methods` - Get user's payment methods
- `POST /payment-methods` - Add payment method
- `PUT /payment-methods/{id}` - Update payment method
- `DELETE /payment-methods/{id}` - Delete payment method
- `GET /invoices` - Get invoices

**Access Control**
- `POST /units/{id}/unlock` - Unlock a unit
- `GET /units/{id}/access` - Get access information
- `POST /units/{id}/share` - Share access
- `DELETE /units/{id}/share/{userId}` - Revoke access

**Admin**
- `GET /admin/units?facility={id}&status={status}` - Get units (admin)
- `PUT /admin/units/{id}/status` - Update unit status

## 🎨 Design Features

- Modern, responsive design
- Mobile-friendly layout
- Gradient color scheme (purple/blue)
- Clean card-based UI
- Intuitive navigation
- Accessible forms and buttons

## 📦 What to Deliver to Your Team

1. **Wireframe PDF** - The wireframe document (already created)
2. **Frontend Code** - This entire `self-storage-app` folder
3. **Configuration Instructions** - This README file
4. **Deployment Guide** - See DEPLOYMENT.md

## 🚢 Deployment Options

### Option 1: AWS S3 + CloudFront (Required for Project)

The project requirements specify deploying to AWS S3 with CloudFront. See `DEPLOYMENT_AWS.md` for instructions.

### Option 2: Vercel (For Testing/Development)

You can also deploy to Vercel for quick testing. See `DEPLOYMENT_VERCEL.md` for instructions.

**Note:** For the final project submission, you must use AWS S3 + CloudFront as specified in the requirements.

## 🐛 Troubleshooting

### "Not authenticated" errors
- Make sure you've updated `js/config.js` with correct Cognito credentials
- Check that the user is logged in
- Verify Cognito User Pool is set up correctly

### API errors
- Verify `API_BASE_URL` in `js/config.js` is correct
- Check that API Gateway is deployed
- Ensure API endpoints match what's in `js/api.js`
- Check browser console for detailed error messages

### CORS errors
- Your backend team needs to configure CORS on API Gateway
- Make sure API Gateway allows requests from your frontend domain

## 📝 Notes for Your Team

1. **Backend Team**: You need to provide the Cognito and API Gateway configuration values
2. **Full Stack Team**: Make sure API endpoints match the frontend expectations
3. **DevOps Team**: Help with AWS S3 + CloudFront deployment

## 🔄 Next Steps

1. Wait for backend team to provide configuration values
2. Update `js/config.js` with real values
3. Test locally
4. Deploy to AWS S3 + CloudFront
5. Test with real backend API
6. Prepare for presentation

## 📞 Need Help?

- Check the browser console for errors
- Verify all configuration values are correct
- Make sure backend API is deployed and accessible
- Test API endpoints with Postman first

---

**Good luck with your capstone project! 🎓**




