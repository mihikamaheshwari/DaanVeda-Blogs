# DaanVeda Platform Deployment Checklist

## 🚀 Pre-Deployment Setup

### 1. Firebase Project Setup
- [ ] Create Firebase project at https://console.firebase.google.com
- [ ] Enable Firestore Database (Native mode)
- [ ] Enable Storage 
- [ ] Create service account and download JSON key
- [ ] Set up Firestore security rules for posts collection

### 2. OpenAI API Setup
- [ ] Get OpenAI API key from https://platform.openai.com/api-keys
- [ ] Ensure sufficient credits for GPT-4 and DALL-E 3 usage

### 3. Environment Variables
Copy `.env.example` to `.env.local` and set:

```bash
# Firebase Admin (from service account JSON)
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=your-service-account@your-project.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYour-Actual-Private-Key-Here\n-----END PRIVATE KEY-----\n"
FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com

# Firebase Client (from project settings)
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abcdef

# OpenAI
OPENAI_API_KEY=sk-your-openai-api-key
```

### 4. Firestore Security Rules
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /posts/{document} {
      allow read: if resource.data.status == 'published';
      allow write: if request.auth != null; // For admin operations
    }
  }
}
```

### 5. Storage Security Rules
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /blog-images/{imageId} {
      allow read: if true; // Public read access
      allow write: if request.auth != null; // Authenticated write
    }
  }
}
```

## 📦 Deployment Options

### Option 1: Vercel (Recommended)
1. Push code to GitHub repository
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Option 2: Netlify
1. Build the project: `npm run build`
2. Deploy the `.next` folder
3. Configure environment variables
4. Set up rewrites for API routes

### Option 3: Self-Hosted
1. Set up Node.js server
2. Install dependencies: `npm install`
3. Build project: `npm run build`
4. Start server: `npm start`

## 🧪 Testing After Deployment

### 1. Basic Functionality
- [ ] Home page loads correctly
- [ ] Navigation works
- [ ] Blog page shows placeholder content if no posts exist

### 2. Admin Panel
- [ ] Admin panel accessible at `/admin`
- [ ] Generate post button works
- [ ] Posts appear in admin dashboard

### 3. Content Generation
- [ ] Generate first post via admin panel
- [ ] Verify post appears on blog page
- [ ] Check individual post page works
- [ ] Verify images are properly uploaded and displayed

### 4. Autonomous System
- [ ] Test API endpoint: `curl -X POST https://your-domain/api/generate-post`
- [ ] Run script: `npm run generate-post`
- [ ] Schedule automated generation (cron job, GitHub Actions, etc.)

## 🔄 Ongoing Maintenance

### Daily
- [ ] Monitor OpenAI API usage
- [ ] Check for any errors in logs

### Weekly  
- [ ] Review generated content quality
- [ ] Update Firebase security rules if needed
- [ ] Monitor storage usage

### Monthly
- [ ] Review AI prompts for optimization
- [ ] Update dependencies
- [ ] Backup Firestore data

## 🚨 Troubleshooting

### Common Issues
1. **Build fails**: Check environment variables are properly set
2. **Images not generating**: Verify OpenAI API key and DALL-E access
3. **Firebase errors**: Check service account permissions
4. **Content quality issues**: Adjust AI prompts in content engine

### Monitoring
- Set up Firebase monitoring alerts
- Monitor OpenAI usage and costs
- Track website performance metrics

---

**🎉 Your autonomous AI publishing platform is ready to generate amazing nonprofit content!**