import React, { useEffect, useState } from "react";

const DarkModeToggle = () => {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
  }, [darkMode]);

  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="btn btn-sm btn-outline-dark"
    >
      <i className={`bi ${darkMode ? "bi-sun" : "bi-moon"}`}></i>
      {darkMode ? "Light" : "Dark"}
    </button>
  );
};

export default DarkModeToggle;
