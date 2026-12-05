const firebaseConfig = {
  apiKey: 'AIzaSyAIZkSogwSkBitNGCrYlUERqTY_GPwQSxw',
  authDomain: 'offshoredev-edu.firebaseapp.com',
  projectId: 'offshoredev-edu',
  storageBucket: 'offshoredev-edu.firebasestorage.app',
  messagingSenderId: '966156608627',
  appId: '1:966156608627:web:ff901bad8704fb115f7606',
  measurementId: 'G-JBWNZ76K03',
};

/**
 * Lazily initializes Firebase App & Auth only when the user initiates Google Sign-In,
 * keeping Firebase Auth iframes and SDK code out of the initial page load.
 */
export async function signInWithGooglePopup() {
  const [{ initializeApp, getApps }, { getAuth, GoogleAuthProvider, signInWithPopup }] = await Promise.all([
    import('firebase/app'),
    import('firebase/auth'),
  ]);

  const app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const provider = new GoogleAuthProvider();
  return signInWithPopup(auth, provider);
}
