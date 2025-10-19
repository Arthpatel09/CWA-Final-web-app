'use client';
import React, { useState, useEffect, createContext } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/globals.css';

/**
 * ThemeContext is used to toggle between dark and light themes across the
 * application. Consumers can read the current theme and toggle it.
 */
export const ThemeContext = createContext({
  theme: 'light',
  toggleTheme: () => {}
});

/**
 * Root layout wraps every page. It provides the header, footer and a
 * shared ThemeContext. It also persists the user’s preferred theme to
 * localStorage so that returning visitors see the same colour scheme.
 */
export default function RootLayout({ children }) {
  const [theme, setTheme] = useState('light');

  // Load the saved theme from localStorage on first render.
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('theme');
      if (stored) setTheme(stored);
    }
  }, []);

  /**
   * Toggle between dark and light themes. The new value is saved to
   * localStorage so it persists between sessions.
   */
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    if (typeof window !== 'undefined') {
      localStorage.setItem('theme', newTheme);
    }
  };

  return (
    <html lang="en" data-theme={theme}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>CWA Assignment</title>
      </head>
      <body>
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
          {/* The header contains the student number, theme toggle and navigation */}
          <Header />
          <main style={{ minHeight: 'calc(100vh - 160px)' }}>{children}</main>
          <Footer />
        </ThemeContext.Provider>
      </body>
    </html>
  );
}