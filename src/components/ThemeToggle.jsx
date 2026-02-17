import React, { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';

const ThemeToggle = () => {
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        try {
            // Check local storage or system preference
            const savedTheme = localStorage.getItem('theme');
            const supportsMatchMedia = typeof window.matchMedia === 'function';
            const systemPrefersDark = supportsMatchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

            if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
                setIsDark(true);
                document.body.classList.add('dark-mode');
            }
        } catch (error) {
            console.error('Theme initialization failed:', error);
        }
    }, []);

    const toggleTheme = () => {
        try {
            if (isDark) {
                document.body.classList.remove('dark-mode');
                localStorage.setItem('theme', 'light');
                setIsDark(false);
            } else {
                document.body.classList.add('dark-mode');
                localStorage.setItem('theme', 'dark');
                setIsDark(true);
            }
        } catch (error) {
            console.error('Theme toggle failed:', error);
            // Keep UI usable even if storage is unavailable.
            if (isDark) {
                document.body.classList.remove('dark-mode');
                setIsDark(false);
            } else {
                document.body.classList.add('dark-mode');
                setIsDark(true);
            }
        }
    };

    return (
        <button
            onClick={toggleTheme}
            aria-label="Toggle Dark Mode"
            style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-primary)',
                transition: 'transform 0.2s ease',
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
            {isDark ? <Sun size={24} /> : <Moon size={24} />}
        </button>
    );
};

export default ThemeToggle;
