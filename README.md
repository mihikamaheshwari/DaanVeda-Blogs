# DaanVeda Autonomous AI Publishing Platform

A fully autonomous AI-powered blog publishing platform for nonprofit knowledge and expertise. Built with Next.js, Firebase, and OpenAI, this system automatically generates high-quality blog content without human intervention.

## 🤖 Autonomous Features

- **Smart Topic Selection**: AI analyzes trending topics and scores them for SEO, monetization, and authority potential
- **Expert Content Generation**: Creates 2000-3000 word expert-level articles on nonprofit topics
- **Professional Image Creation**: Generates stunning hero images using DALL-E 3
- **Automatic Publishing**: Complete end-to-end content pipeline with zero human input
- **SEO Optimization**: Includes meta titles, descriptions, and structured content

## 🏗️ Architecture

### Tech Stack
- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Backend**: Firebase Firestore, Firebase Storage, Firebase Admin SDK
- **AI**: OpenAI GPT-4 (content) + DALL-E 3 (images)
- **Deployment**: Vercel-ready

### Content Pipeline
1. **Topic Generation** → AI selects trending nonprofit topics
2. **Article Creation** → Generates comprehensive expert content  
3. **Image Generation** → Creates professional hero images
4. **Storage** → Uploads to Firebase Storage
5. **Publishing** → Saves to Firestore and publishes

## 📋 Content Strategy

DaanVeda focuses on the Indian nonprofit ecosystem:

- NGO fundraising strategies
- Corporate Social Responsibility (CSR)
- Grant writing and donor acquisition
- Donor psychology and behavior
- Digital outreach for nonprofits
- Nonprofit technology solutions
- Philanthropy trends in India
- Impact measurement and reporting

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- Firebase project with Firestore and Storage enabled
- OpenAI API key

### 1. Installation
```bash
git clone <repository-url>
cd daanveda-platform
npm install
```

### 2. Environment Setup
Copy `.env.example` to `.env.local` and fill in your credentials:

```bash
# Firebase Configuration
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=your-client-email  
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_PRIVATE_KEY\n-----END PRIVATE KEY-----\n"
FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com

# Firebase Client Config
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id

# OpenAI Configuration
OPENAI_API_KEY=your-openai-api-key
```

### 3. Firebase Setup
1. Create a Firebase project at https://console.firebase.google.com
2. Enable Firestore Database
3. Enable Storage
4. Create a service account and download the JSON key
5. Extract the credentials for your `.env.local` file

### 4. Development
```bash
npm run dev
```

Open http://localhost:3000 to see the application.

## 🎯 Usage

### Generate Content via Admin Panel
1. Go to `/admin`
2. Click "Generate New Post"
3. Watch the AI create a complete blog post with image

### Generate Content via Script
```bash
npm run generate-post
```

### Manual API Call
```bash
curl -X POST http://localhost:3000/api/generate-post
```

## 📁 Project Structure

```
src/
├── app/
│   ├── admin/              # Admin dashboard
│   ├── blog/               # Blog listing and post pages
│   ├── api/                # API routes
│   └── globals.css         # Global styles
├── components/
│   ├── ui/                 # Shared UI components
│   └── blog/               # Blog-specific components
├── lib/
│   ├── content-engine/     # AI content generation system
│   ├── firebase.ts         # Firebase client config
│   ├── firebase-admin.ts   # Firebase admin config
│   └── openai.ts           # OpenAI configuration
└── styles/
    └── daanveda-theme.ts   # Design system
scripts/
└── publish.js              # Standalone publishing script
```

## 🎨 Design System

The platform uses a clean, professional design inspired by modern nonprofit and business websites:

- **Colors**: Blue primary (#3b82f6), professional grays
- **Typography**: Clean, readable sans-serif fonts
- **Layout**: Card-based design with generous whitespace
- **Images**: Professional, inspiring nonprofit imagery

## 🔧 Configuration

### Content Engine Settings
- **Model**: GPT-4 for content generation
- **Image Model**: DALL-E 3 for hero images
- **Article Length**: 2000-3000 words
- **Image Size**: 1792×1024 (blog hero format)

### Firebase Collections
- **posts**: Main blog posts collection
  - Fields: title, slug, content, category, tags, image, SEO data, timestamps

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms
The application is a standard Next.js app and can be deployed to any platform that supports Node.js.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For questions and support:
- Create an issue on GitHub
- Check the documentation
- Review the code examples

---

**Built with ❤️ for the nonprofit community**
