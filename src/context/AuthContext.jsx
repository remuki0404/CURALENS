import { createContext, useContext, useState, useEffect } from 'react';
import { auth } from '../config/firebase';
import {
    onAuthStateChanged,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut,
    sendPasswordResetEmail,
    updateProfile
} from 'firebase/auth';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let unsubscribe;
        try {
            unsubscribe = onAuthStateChanged(auth, (user) => {
                setUser(user);
                setLoading(false);
            });
        } catch (e) {
            // Firebase not configured, use demo mode
            setLoading(false);
        }
        return () => unsubscribe && unsubscribe();
    }, []);

    const login = async (email, password) => {
        setError('');
        try {
            const result = await signInWithEmailAndPassword(auth, email, password);
            return result;
        } catch (e) {
            setError(e.message);
            throw e;
        }
    };

    const register = async (name, email, password) => {
        setError('');
        try {
            const result = await createUserWithEmailAndPassword(auth, email, password);
            await updateProfile(result.user, { displayName: name });
            return result;
        } catch (e) {
            setError(e.message);
            throw e;
        }
    };

    const logout = async () => {
        try {
            await signOut(auth);
        } catch (e) {
            setError(e.message);
        }
    };

    const resetPassword = async (email) => {
        setError('');
        try {
            await sendPasswordResetEmail(auth, email);
        } catch (e) {
            setError(e.message);
            throw e;
        }
    };

    // Demo login for when Firebase is not configured
    const demoLogin = (name = 'Demo User') => {
        setUser({
            displayName: name,
            email: 'demo@curalens.app',
            uid: 'demo-user-001'
        });
    };

    const demoLogout = () => {
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{
            user, loading, error, setError,
            login, register, logout, resetPassword,
            demoLogin, demoLogout
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
