import React, { useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ThemeContext } from '../app/layout';

/**
 * Header component displays the student number, a theme toggle and a
 * hamburger/kabab style navigation menu. It remembers the last visited
 * section in a cookie so that refreshing the page returns you to the same
 * location.
 */
export default function Header() {
  const router = useRouter();
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [menuOpen, setMenuOpen] = useState(false);

  // Replace these placeholders with your own details. They appear on every page.
  const studentName = 'Arth Patel';
  const studentNumber = '21134265';

  /**
   * When the component mounts, read the lastNav cookie. If it exists then
   * programmatically navigate to that page. This ensures the application
   * remembers which navigation tab was selected across sessions.
   */
  useEffect(() => {
    if (typeof document !== 'undefined') {
      const match = document.cookie
        .split(';')
        .map((c) => c.trim())
        .find((c) => c.startsWith('lastNav='));
      if (match) {
        const value = match.split('=')[1];
        if (value) {
          router.push('/' + value);
        }
      }
    }
  }, [router]);

  /**
   * When a navigation link is clicked this function updates the lastNav
   * cookie, closes the hamburger menu and pushes the new route.
   *
   * @param {string} route the route segment (empty string for the home page)
   */
  const handleNav = (route) => {
    // Persist the selected page in a cookie for a week
    document.cookie = `lastNav=${route}; path=/; max-age=${7 * 24 * 60 * 60}`;
    setMenuOpen(false);
    router.push('/' + route);
  };

  return (
    <header className="header">
      <div className="header-top">
        <div className="student-info">
          {/* Display the student number in the top left as required by the brief */}
          <span className="student-number">{studentNumber}</span>
        </div>
        <div className="actions">
          {/* Theme toggle uses the ThemeContext to switch modes */}
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? 'Light' : 'Dark'} Mode
          </button>
          {/* Hamburger menu button (horizontal lines). Uses the same handler as the kebab */}
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
          >
            <span className={menuOpen ? 'hamburger open' : 'hamburger'} />
          </button>
          {/* Kebab menu button (vertical dots). It toggles the same menu state. */}
          <button
            className="kebab-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
          >
            <span className="kebab"></span>
          </button>
        </div>
      </div>
      {/* Navigation links. Use buttons so we can attach click handlers and avoid
          anchor default behaviour interfering with client-side routing. */}
      <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Main Navigation">
        <ul>
          <li>
            <button onClick={() => handleNav('')} aria-label="Home">
              Home
            </button>
          </li>
          <li>
            <button onClick={() => handleNav('about')} aria-label="About page">
              About
            </button>
          </li>
          <li>
            <button onClick={() => handleNav('tabs')} aria-label="Tabs page">
              Tabs
            </button>
          </li>
          <li>
            <button onClick={() => handleNav('escape-room')} aria-label="Escape Room page">
              Escape Room
            </button>
          </li>
          <li>
            <button onClick={() => handleNav('coding-races')} aria-label="Coding Races page">
              Coding Races
            </button>
          </li>
          <li>
            <button onClick={() => handleNav('court-room')} aria-label="Court Room page">
              Court Room
            </button>
          </li>
          <li>
            <button onClick={() => handleNav('feedback')} aria-label="Feedback page">
              Feedback
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}