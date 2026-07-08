import { Outlet } from "react-router-dom";
import { useContext } from "react";
import Navbar from "../components/Navbar";
import ThemeContext from "../context/ThemeContext";

function Layout() {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen transition-all duration-300 ${
        darkMode
          ? "bg-gray-900 text-white"
          : "bg-gray-100 text-black"
      }`}
    >
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="px-4 py-6">
        <Outlet />
      </main>

      {/* Footer */}
      <footer
        className={`mt-10 py-6 text-center shadow-md transition-all duration-300 ${
          darkMode
            ? "bg-gray-800 text-white"
            : "bg-white text-gray-800"
        }`}
      >
        <p className="text-lg font-semibold">
          © 2026 React Learning Project
        </p>

        <p
          className={`mt-2 text-sm ${
            darkMode
              ? "text-gray-300"
              : "text-gray-500"
          }`}
        >
          Built with React, Tailwind CSS & React Router
        </p>
      </footer>
    </div>
  );
}

export default Layout;