import { createContext, useCallback, useEffect, useMemo, useState } from "react";

export const ThemeContext = createContext({
  theme: "light",
  darkMode: false,
  toggleTheme: () => {},
});

const STORAGE_KEY = "darkMode";

// Pehli render se hi sahi mode (localStorage se), taake page par jhatka na lage
function getInitialDarkMode() {
  try {
    return localStorage.getItem(STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

export function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(getInitialDarkMode);

  // `dark` class html aur body dono par (Tailwind ke dark: classes ke liye)
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    document.body.classList.toggle("dark", darkMode);

    try {
      localStorage.setItem(STORAGE_KEY, String(darkMode));
    } catch {
      /* private mode mein storage band ho sakti hai, koi masla nahi */
    }
  }, [darkMode]);

  const toggleTheme = useCallback(() => setDarkMode((prev) => !prev), []);

  const value = useMemo(
    () => ({
      theme: darkMode ? "dark" : "light", // Navbar, Header, About waghera yehi padhte hain
      darkMode, // purane code ke liye
      toggleTheme,
    }),
    [darkMode, toggleTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}