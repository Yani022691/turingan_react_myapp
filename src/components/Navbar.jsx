import { useState } from "react";

function Navbar() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => {
    setDarkMode(!darkMode);

    if (!darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <header className="py-7 fixed w-full z-50 bg-white dark:bg-gray-900 shadow-md">
      <div className="max-w-6xl mx-auto px-4">

        <div className="flex justify-between items-center">

          {/* logo */}
          <div className="flex items-center gap-2">
            <img
              className="size-8"
              src="src/assets/img/apple-touch-icon.webp"
              alt="logo"
            />
            <span className="text-xl font-bold dark:text-white">MyApp</span>
          </div>

          {/* nav */}
          <nav>
            <ul className="flex gap-6 items-center dark:text-white">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#contact">Contact</a></li>

              <li>
                <button
                  onClick={toggleTheme}
                  className="text-xl"
                >
                  {darkMode ? "☀️" : "🌙"}
                </button>
              </li>

            </ul>
          </nav>

        </div>

      </div>
    </header>
  );
}

export default Navbar;