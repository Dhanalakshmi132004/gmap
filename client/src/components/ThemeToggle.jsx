import React from 'react';
import useTheme from '../hooks/useTheme.js';

const ThemeToggle = ({ className = '' }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={`px-4 py-2 rounded-xl border border-[var(--border)] bg-[var(--surface-strong)] text-sm ${className}`}
    >
      {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
    </button>
  );
};

export default ThemeToggle;
