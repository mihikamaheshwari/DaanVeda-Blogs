// lib/firebase-admin.ts
import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getStorage } from 'firebase-admin/storage';

// Initialize Firebase Admin SDK
const adminApps = getApps();
let adminApp;

if (adminApps.length === 0) {
  try {
    adminApp = initializeApp({
      credential: cert({
        projectId: process.env.FIREBASE_PROJECT_ID || 'dummy-project',
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL || 'dummy@dummy.iam.gserviceaccount.com',
        privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n') || '-----BEGIN PRIVATE KEY-----\ndummy\n-----END PRIVATE KEY-----',
      }),
      storageBucket: process.env.FIREBASE_STORAGE_BUCKET || 'dummy-project.appspot.com',
    });
  } catch (error) {
    console.log('Firebase Admin initialization error (expected during build):', error);
    // Create a dummy app for build time
    adminApp = null;
  }
} else {
  adminApp = adminApps[0];
}

export const db = adminApp ? getFirestore(adminApp) : null as any;
export const storage = adminApp ? getStorage(adminApp) : null as any;
export default adminApp;