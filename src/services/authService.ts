import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';

const USERS_COLLECTION = 'users';

/**
 * Register User
 */
export const registerUser = async (
  name: string,
  email: string,
  password: string,
) => {
  try {
    // Create Authentication Account
    const userCredential =
      await auth().createUserWithEmailAndPassword(
        email,
        password,
      );

    const uid = userCredential.user.uid;

    // Save user profile to Firestore
    await firestore()
      .collection(USERS_COLLECTION)
      .doc(uid)
      .set({
        uid,
        name,
        email,
        createdAt:
          firestore.FieldValue.serverTimestamp(),
      });

    return userCredential.user;
  } catch (error) {
    throw error;
  }
};

/**
 * Login User
 */
export const loginUser = async (
  email: string,
  password: string,
) => {
  try {
    const userCredential =
      await auth().signInWithEmailAndPassword(
        email,
        password,
      );

    return userCredential.user;
  } catch (error) {
    throw error;
  }
};

/**
 * Logout User
 */
export const logoutUser = async () => {
  try {
    await auth().signOut();
  } catch (error) {
    throw error;
  }
};

/**
 * Reset Password
 */
export const resetPassword = async (
  email: string,
) => {
  try {
    await auth().sendPasswordResetEmail(
      email,
    );
  } catch (error) {
    throw error;
  }
};

/**
 * Get Logged-in User Profile
 */
export const getCurrentUser = async () => {
  const uid = auth().currentUser?.uid;

  if (!uid) {
    return null;
  }

  const document = await firestore()
    .collection(USERS_COLLECTION)
    .doc(uid)
    .get();

  return document.data();
};