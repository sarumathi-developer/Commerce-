import React from 'react';
import Lightbutton from '../assets/website/light-mode-button.png';
import Darkbutton from '../assets/website/dark-mode-button.png';

const DarkMode = () => {
  const [theme, setTheme] = React.useState(localStorage.getItem("theme")? 
localStorage.getItem("theme"):"light");
const element = document.documentElement; //access to the html element
// set theme to localStorage and html element
React.useEffect(()=>{
  localStorage.setItem("theme", theme);
  if(theme==="dark"){
    element.classList.add("dark");
    element.classList.add("dark");
  } else{
    element.classList.remove("light");
    element.classList.remove("dark");
  }
})

  const handleToggle = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <div className="flex items-center gap-2">
      <button 
        onClick={handleToggle}
        className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
        title="Toggle dark mode"
      >
        {theme === "light" ? (
          <img src={Lightbutton} alt="Toggle to light mode" className="w-6 h-6" />
        ) : (
          <img src={Darkbutton} alt="Toggle to dark mode" className="w-6 h-6" />
        )}
      </button>
    </div>
  );
};

export default DarkMode;