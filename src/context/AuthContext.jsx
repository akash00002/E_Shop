import { createContext, useContext, useState, useEffect } from 'react';
import { onAuthStateChanged, signOut as firebaseSignOut } from 'firebase/auth';
import { auth } from '../config/firebaseConfig';

// Create the context
const AuthContext = createContext();

// Create a custom hook to use the context
export function useAuth() {
    return useContext(AuthContext);
}

// Create the provider component
export function AuthProvider({ children }) {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Function to sign out
    const logout = () => {
        return firebaseSignOut(auth);
    };

    useEffect(() => {
        // This listener checks for login/logout and updates the state
        const unsubscribe = onAuthStateChanged(auth, user => {
            setCurrentUser(user);
            setLoading(false);
        });

        // Cleanup the listener when the component unmounts
        return unsubscribe;
    }, []);

    const value = {
        currentUser,
        logout
    };

    // Don't render the app until Firebase has checked auth status
    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
}