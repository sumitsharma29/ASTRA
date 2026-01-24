import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
    const [isDark, setIsDark] = useState(true); // Default to Dark
    const [themeVariant, setThemeVariant] = useState('obsidian'); // obsidian, neon, ceramic, clean

    // Effect to apply dark class
    useEffect(() => {
        const root = window.document.documentElement;
        if (isDark) {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
    }, [isDark]);

    // Effect to apply data-theme attribute
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', themeVariant);
    }, [themeVariant]);

    const toggleTheme = () => {
        setIsDark((prev) => {
            const newDark = !prev;
            // Auto-switch variant based on new mode
            if (newDark) {
                setThemeVariant('obsidian');
            } else {
                setThemeVariant('ceramic');
            }
            return newDark;
        });
    };

    const value = {
        isDark,
        themeVariant,
        toggleTheme,
        setThemeVariant
    };

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    );
};
