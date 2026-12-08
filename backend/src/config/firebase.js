const { initializeApp, cert } = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');

const projectId = process.env.FIREBASE_PROJECT_ID?.trim();

if (!projectId) {
  throw new Error('Falta configurar FIREBASE_PROJECT_ID');
}


const rutaLlave = process.env.GOOGLE_APPLICATION_CREDENTIALS?.trim();

const firebaseApp = initializeApp({
  projectId,
  ...(rutaLlave ? { credential: cert(rutaLlave) } : {})
});

const firebaseAuth = getAuth(firebaseApp);

module.exports = firebaseAuth;