# Deploying to Vercel

This guide shows you how to deploy the frontend to Vercel for testing purposes.

## ⚠️ Important Note

**For your final project submission, you MUST deploy to AWS S3 + CloudFront as specified in the project requirements.** Vercel is only for testing/development.

## Prerequisites

1. A Vercel account (free at [vercel.com](https://vercel.com))
2. Git repository (GitHub, GitLab, or Bitbucket)

## Step 1: Prepare Your Code

1. Make sure all your files are in the `self-storage-app` folder
2. Create a `vercel.json` file in the root of `self-storage-app`:

```json
{
  "version": 2,
  "builds": [
    {
      "src": "**/*",
      "use": "@vercel/static"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/$1"
    }
  ]
}
```

## Step 2: Push to Git Repository

1. Initialize git (if not already done):
   ```bash
   cd self-storage-app
   git init
   git add .
   git commit -m "Initial commit - Self Storage Frontend"
   ```

2. Create a repository on GitHub/GitLab/Bitbucket

3. Push your code:
   ```bash
   git remote add origin YOUR_REPO_URL
   git push -u origin main
   ```

## Step 3: Deploy to Vercel

### Option A: Using Vercel Website

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "New Project"
3. Import your Git repository
4. Configure:
   - **Framework Preset**: Other
   - **Root Directory**: `self-storage-app` (if your repo has other folders)
   - **Build Command**: Leave empty (static site)
   - **Output Directory**: `.` (current directory)
5. Click "Deploy"
6. Wait for deployment to complete
7. Your app will be live at `your-project.vercel.app`

### Option B: Using Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Login to Vercel:
   ```bash
   vercel login
   ```

3. Deploy:
   ```bash
   cd self-storage-app
   vercel
   ```

4. Follow the prompts:
   - Set up and deploy? **Yes**
   - Which scope? **Your account**
   - Link to existing project? **No**
   - Project name? **self-storage-app** (or your choice)
   - Directory? **./** (current directory)

5. Your app will be deployed and you'll get a URL

## Step 4: Update Configuration

After deployment, you need to update your `js/config.js` with the correct API Gateway URL. You can either:

1. Update the file and redeploy, OR
2. Use Vercel Environment Variables (recommended)

### Using Environment Variables

1. Go to your Vercel project settings
2. Navigate to "Environment Variables"
3. Add these variables:
   - `VITE_AWS_REGION` = `af-south-1`
   - `VITE_USER_POOL_ID` = Your Cognito User Pool ID
   - `VITE_CLIENT_ID` = Your Cognito Client ID
   - `VITE_API_URL` = Your API Gateway URL

4. Update `js/config.js` to use environment variables (if using a build tool) or keep hardcoded values

## Step 5: Configure CORS

Your backend team needs to add your Vercel domain to the CORS allowed origins in API Gateway.

Example Vercel URL: `https://self-storage-app.vercel.app`

## Step 6: Test

1. Visit your Vercel URL
2. Try registering a new user
3. Test the login
4. Browse facilities
5. Test booking flow

## Troubleshooting

### 404 Errors on Routes
- Vercel needs to handle client-side routing
- Make sure `vercel.json` is configured correctly
- All routes should serve `index.html` for SPA behavior

### CORS Errors
- Backend needs to whitelist your Vercel domain
- Check API Gateway CORS settings

### Authentication Not Working
- Verify Cognito configuration in `js/config.js`
- Check that Cognito User Pool allows your Vercel domain
- Verify API Gateway is configured correctly

## Next Steps

Once testing is complete, deploy to AWS S3 + CloudFront for the final submission (see `DEPLOYMENT_AWS.md`).

---

**Remember**: Vercel is for testing only. Final deployment must be on AWS!

