import { createContext, useState, useEffect, use } from "react";

const ThemeBioContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("dark");

  const handleDarkBtn = () => {
    setTheme((prevTheme) => (prevTheme === "dark" ? "light" : "dark"));
  };

  // 🔥 Update body background whenever theme changes
  useEffect(() => {
    document.body.style.backgroundColor = theme === "dark" ? "black" : "white";
    document.body.style.color = theme === "dark" ? "white" : "black";
  }, [theme]);

  return (
    <ThemeBioContext.Provider value={{ theme, handleDarkBtn }}>
      {children}
    </ThemeBioContext.Provider>
  );
};

export const DataContext = () => {
  const { theme, handleDarkBtn } = use(ThemeBioContext);

  return (
    <div className="app">
      <h1>Dark Light Mode Website</h1>
      <p>Welcome to the dark light mode website!</p>
      <button onClick={handleDarkBtn} className="button">
        {theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
      </button>
    </div>
  );
};
