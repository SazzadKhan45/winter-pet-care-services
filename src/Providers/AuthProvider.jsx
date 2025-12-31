import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import { auth } from "../Firebase/Firebase.config";

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  // register user email & password
  const registerUserEmailPassword = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  };

  // User profile update function
  const userProfileUpdate = (userProfile) => {
    return updateProfile(auth.currentUser, {
      userProfile,
    });
  };
  // Login with Email & password
  const loginUserEmailPassword = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  // Login Google
  const loginWithGoogle = (provider) => {
    return signInWithPopup(auth, provider);
  };

  // Send a password reset email
  const resetPassword = (email) => {
    return sendPasswordResetEmail(auth, email);
  };

  // LogOut user function
  const logoutUser = () => {
    return signOut(auth);
  };

  // onState change function
  useEffect(() => {
    setLoading(true);
    const unSubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => {
      unSubscribe();
    };
  }, []);

  // auth info fun
  const authInfo = {
    user,
    loading,
    setUser,
    setLoading,
    registerUserEmailPassword,
    userProfileUpdate,
    loginUserEmailPassword,
    resetPassword,
    loginWithGoogle,
    logoutUser,
  };

  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
