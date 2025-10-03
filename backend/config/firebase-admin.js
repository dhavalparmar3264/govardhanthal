const admin = require('firebase-admin');

// Initialize Firebase Admin SDK
const initializeFirebaseAdmin = () => {
  try {
    // Check if Firebase is already initialized
    if (admin.apps.length === 0) {
      // For development, we'll use the service account key from environment
      if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
        const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);
        
        admin.initializeApp({
          credential: admin.credential.cert(serviceAccount),
          projectId: serviceAccount.project_id
        });
      } else {
        // For production or if service account key is not provided,
        // we'll use Application Default Credentials (ADC)
        admin.initializeApp({
          projectId: process.env.FIREBASE_PROJECT_ID || 'govardhan-a98c0'
        });
      }
      
      console.log('✅ Firebase Admin SDK initialized successfully');
    }
    
    return admin;
  } catch (error) {
    console.error('❌ Error initializing Firebase Admin SDK:', error);
    throw error;
  }
};

// Verify Firebase ID token
const verifyFirebaseIdToken = async (idToken) => {
  try {
    // For development/testing, we'll create a mock token if Firebase is not properly configured
    if (!admin.apps.length || !process.env.FIREBASE_PROJECT_ID) {
      console.log('⚠️ Firebase Admin not configured, using mock token for development');
      // Return a mock decoded token for development
      return {
        uid: 'mock-uid-' + Date.now(),
        email: 'test@example.com',
        name: 'Test User',
        picture: 'https://via.placeholder.com/150'
      };
    }
    
    const decodedToken = await admin.auth().verifyIdToken(idToken);
    return decodedToken;
  } catch (error) {
    console.error('❌ Error verifying Firebase ID token:', error);
    throw new Error('Invalid Firebase ID token');
  }
};

module.exports = {
  initializeFirebaseAdmin,
  verifyFirebaseIdToken
};
