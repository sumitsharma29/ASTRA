import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth, googleProvider } from '../firebase';
import { signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isMockUser, setIsMockUser] = useState(false);

    // Mock User Data
    const mockUser = {
        uid: 'mock-user-123',
        displayName: 'Cadet Astro',
        email: 'cadet@astra.sim',
        photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
        stats: {
            xp: 1250,
            rank: 'Explorer',
        }
    };

    useEffect(() => {
        // Check local storage for mock mode
        const storedMock = localStorage.getItem('astra_mock_mode');
        if (storedMock === 'true') {
            setCurrentUser(mockUser);
            setIsMockUser(true);
            setLoading(false);
            return;
        }

        // If Auth is not initialized (missing config), stop loading
        if (!auth) {
            setLoading(false);
            return;
        }

        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setCurrentUser(user);
            setIsMockUser(false);
            setLoading(false);
        });

        return unsubscribe;
    }, []);

    const loginWithGoogle = async () => {
        if (!auth) {
            alert("Firebase is not configured. Please use Simulation Mode.");
            return;
        }
        try {
            await signInWithPopup(auth, googleProvider);
        } catch (error) {
            console.error("Auth Error", error);
            throw error;
        }
    };

    const signup = async (email, password) => {
        if (auth) {
            const { createUserWithEmailAndPassword, updateProfile } = await import('firebase/auth');
            const result = await createUserWithEmailAndPassword(auth, email, password);
            // Set default display name 
            await updateProfile(result.user, { displayName: "Cadet Recruit" });
            return result;
        } else {
            // Mock Signup
            const newMockUser = { ...mockUser, email, displayName: 'Cadet Recruit' };
            localStorage.setItem('astra_mock_mode', 'true');
            localStorage.setItem('astra_mock_user', JSON.stringify(newMockUser));
            setCurrentUser(newMockUser);
            setIsMockUser(true);
        }
    };

    const login = async (email, password) => {
        if (auth) {
            const { signInWithEmailAndPassword } = await import('firebase/auth');
            return await signInWithEmailAndPassword(auth, email, password);
        } else {
            // Mock Login
            // Accept any credentials for demo
            localStorage.setItem('astra_mock_mode', 'true');
            setCurrentUser(mockUser);
            setIsMockUser(true);
        }
    };

    const logout = async () => {
        if (isMockUser) {
            localStorage.removeItem('astra_mock_mode');
            localStorage.removeItem('astra_mock_user');
            setIsMockUser(false);
            setCurrentUser(null);
        } else if (auth) {
            await signOut(auth);
        }
    };

    const enterSimulationMode = () => {
        localStorage.setItem('astra_mock_mode', 'true');
        setCurrentUser(mockUser);
        setIsMockUser(true);
    };

    const value = {
        currentUser,
        isMockUser,
        loginWithGoogle,
        signup,
        login,
        logout,
        enterSimulationMode,
        loading
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
