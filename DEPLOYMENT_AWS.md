# Deploying to AWS S3 + CloudFront

This is the **REQUIRED** deployment method for your capstone project.

## Prerequisites

1. AWS Account
2. AWS CLI installed and configured
3. Your backend team should have CloudFormation/SAM/CDK templates ready
4. S3 bucket for hosting
5. CloudFront distribution

## Step 1: Prepare Your Files

Make sure all your frontend files are ready in the `self-storage-app` folder.

## Step 2: Create S3 Bucket

```bash
# Create S3 bucket (replace with your bucket name)
aws s3 mb s3://self-storage-frontend-yourname --region af-south-1

# Enable static website hosting
aws s3 website s3://self-storage-frontend-yourname \
    --index-document index.html \
    --error-document index.html
```

## Step 3: Upload Files to S3

```bash
# Upload all files
cd self-storage-app
aws s3 sync . s3://self-storage-frontend-yourname --exclude "*.md" --exclude ".git/*"

# Or using the AWS Console:
# 1. Go to S3 in AWS Console
# 2. Select your bucket
# 3. Click "Upload"
# 4. Select all files (except .md files)
# 5. Click "Upload"
```

## Step 4: Configure S3 Bucket Policy

Create a bucket policy to allow public read access:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::self-storage-frontend-yourname/*"
    }
  ]
}
```

Apply it:
```bash
# Save the policy to bucket-policy.json, then:
aws s3api put-bucket-policy --bucket self-storage-frontend-yourname --policy file://bucket-policy.json
```

## Step 5: Create CloudFront Distribution

### Option A: Using AWS Console

1. Go to CloudFront in AWS Console
2. Click "Create Distribution"
3. Configure:
   - **Origin Domain**: Select your S3 bucket
   - **Origin Path**: Leave empty
   - **Viewer Protocol Policy**: Redirect HTTP to HTTPS
   - **Allowed HTTP Methods**: GET, HEAD, OPTIONS
   - **Cache Policy**: CachingOptimized (or create custom)
   - **Default Root Object**: `index.html`
4. Click "Create Distribution"
5. Wait for deployment (15-20 minutes)

### Option B: Using CloudFormation

Create a CloudFormation template (your DevOps team can help):

```yaml
Resources:
  S3Bucket:
    Type: AWS::S3::Bucket
    Properties:
      BucketName: self-storage-frontend
      WebsiteConfiguration:
        IndexDocument: index.html
        ErrorDocument: index.html
      PublicAccessBlockConfiguration:
        BlockPublicAcls: false
        BlockPublicPolicy: false
        IgnorePublicAcls: false
        RestrictPublicBuckets: false

  S3BucketPolicy:
    Type: AWS::S3::BucketPolicy
    Properties:
      Bucket: !Ref S3Bucket
      PolicyDocument:
        Statement:
          - Effect: Allow
            Principal: '*'
            Action: s3:GetObject
            Resource: !Sub '${S3Bucket}/*'

  CloudFrontDistribution:
    Type: AWS::CloudFront::Distribution
    Properties:
      DistributionConfig:
        Origins:
          - DomainName: !GetAtt S3Bucket.RegionalDomainName
            Id: S3Origin
            S3OriginConfig:
              OriginAccessIdentity: ''
        Enabled: true
        DefaultRootObject: index.html
        ViewerProtocolPolicy: redirect-to-https
        DefaultCacheBehavior:
          TargetOriginId: S3Origin
          ViewerProtocolPolicy: redirect-to-https
          AllowedMethods:
            - GET
            - HEAD
            - OPTIONS
          CachedMethods:
            - GET
            - HEAD
          ForwardedValues:
            QueryString: false
            Cookies:
              Forward: none
          MinTTL: 0
          DefaultTTL: 86400
          MaxTTL: 31536000
        CustomErrorResponses:
          - ErrorCode: 404
            ResponseCode: 200
            ResponsePagePath: /index.html
            ErrorCachingMinTTL: 300

Outputs:
  CloudFrontURL:
    Value: !GetAtt CloudFrontDistribution.DomainName
    Description: CloudFront Distribution URL
  S3BucketName:
    Value: !Ref S3Bucket
    Description: S3 Bucket Name
```

## Step 6: Update Configuration

After deployment, update `js/config.js` with:
- Your API Gateway URL
- Your Cognito User Pool ID
- Your Cognito Client ID

Then re-upload to S3:
```bash
aws s3 sync . s3://self-storage-frontend-yourname --exclude "*.md"
```

## Step 7: Configure CORS

Your backend team needs to add your CloudFront domain to API Gateway CORS settings.

## Step 8: Test

1. Visit your CloudFront URL (e.g., `https://d1234567890.cloudfront.net`)
2. Test all functionality
3. Verify authentication works
4. Test API calls

## Step 9: Custom Domain (Optional)

1. Get a domain (Route 53 or external)
2. Create SSL certificate in AWS Certificate Manager
3. Add alternate domain name in CloudFront
4. Update DNS records

## Infrastructure as Code

For your project, you should use CloudFormation, SAM, or CDK. Work with your DevOps team member to create the deployment templates.

### Example SAM Template Structure

```yaml
AWSTemplateFormatVersion: '2010-09-09'
Transform: AWS::Serverless-2016-10-31

Resources:
  FrontendBucket:
    Type: AWS::S3::Bucket
    Properties:
      BucketName: !Sub '${AWS::StackName}-frontend'
      WebsiteConfiguration:
        IndexDocument: index.html
        ErrorDocument: index.html

  # ... CloudFront distribution ...
```

## Troubleshooting

### 404 Errors
- Make sure `index.html` is the default root object
- Check S3 bucket policy allows public read
- Verify CloudFront error pages are configured

### CORS Errors
- Backend must whitelist CloudFront domain
- Check API Gateway CORS configuration

### Files Not Updating
- CloudFront caches files
- Invalidate cache: `aws cloudfront create-invalidation --distribution-id YOUR_ID --paths "/*"`
- Or wait for cache to expire

## Next Steps

1. Document your deployment process
2. Include CloudFormation/SAM/CDK templates in your repo
3. Test thoroughly
4. Prepare for presentation

---

**This is the required deployment method for your project submission!**

