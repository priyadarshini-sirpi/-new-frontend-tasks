import { NavLink } from "react-router-dom";
import { useContext, useState } from "react";
import { Menu, X, ShoppingCart, Heart } from "lucide-react";
import CartContext from "../context/CartContext";
import WishlistContext from "../context/WishlistContext";
import ThemeContext from "../context/ThemeContext";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { cart } = useContext(CartContext);
  const { wishlist } = useContext(WishlistContext);
  const { darkMode, toggleTheme } = useContext(ThemeContext);

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const navLink =
    "hover:text-yellow-300 transition duration-300";

  const activeLink =
    "text-yellow-300 font-semibold";

  return (
    <nav className="sticky top-0 z-50 bg-blue-600 text-white shadow-lg">

      <div className="max-w-screen-2xl mx-auto px-8 h-20 flex items-center justify-between">

        {/* Logo */}
        <NavLink
          to="/"
          className="text-3xl font-bold whitespace-nowrap"
        >
          React App
        </NavLink>

        {/* Desktop Menu */}
        <div className="hidden xl:flex items-center gap-5 text-[15px] font-medium">

          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? activeLink : navLink
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/features"
            className={({ isActive }) =>
              isActive ? activeLink : navLink
            }
          >
            Features
          </NavLink>

          <NavLink
            to="/feature-section"
            className={({ isActive }) =>
              isActive ? activeLink : navLink
            }
          >
            UI
          </NavLink>

          <NavLink
            to="/testimonial"
            className={({ isActive }) =>
              isActive ? activeLink : navLink
            }
          >
            Testimonials
          </NavLink>

          <NavLink
            to="/pricing"
            className={({ isActive }) =>
              isActive ? activeLink : navLink
            }
          >
            Pricing
          </NavLink>

          <NavLink
            to="/gallery"
            className={({ isActive }) =>
              isActive ? activeLink : navLink
            }
          >
            Gallery
          </NavLink>

          <NavLink
            to="/blog"
            className={({ isActive }) =>
              isActive ? activeLink : navLink
            }
          >
            Blog
          </NavLink>

          <NavLink
            to="/counter"
            className={({ isActive }) =>
              isActive ? activeLink : navLink
            }
          >
            Counter
          </NavLink>

          <NavLink
            to="/users"
            className={({ isActive }) =>
              isActive ? activeLink : navLink
            }
          >
            Users
          </NavLink>

          <NavLink
            to="/todo"
            className={({ isActive }) =>
              isActive ? activeLink : navLink
            }
          >
            Todo
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive ? activeLink : navLink
            }
          >
            Contact
          </NavLink>

          <NavLink
            to="/students"
            className={({ isActive }) =>
              isActive ? activeLink : navLink
            }
          >
            Students
          </NavLink>

          <NavLink
            to="/custom-card"
            className={({ isActive }) =>
              isActive ? activeLink : navLink
            }
          >
            Tailwind
          </NavLink>

        </div>

        {/* Right Side */}
        <div className="hidden xl:flex items-center gap-5">

          <NavLink
            to="/shop"
            className="flex items-center gap-1"
          >
            <ShoppingCart size={20} />
            <span>{totalItems}</span>
          </NavLink>

          <NavLink
            to="/wishlist"
            className="flex items-center gap-1"
          >
            <Heart size={20} />
            <span>{wishlist.length}</span>
          </NavLink>

          <button
            onClick={toggleTheme}
            className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100"
          >
            {darkMode ? "☀ Light" : "🌙 Dark"}
          </button>

        </div>

        {/* Mobile Button */}
        <button
          className="xl:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={30} /> : <Menu size={30} />}
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="xl:hidden bg-blue-700 flex flex-col gap-4 px-8 py-6">

          {[
            ["Home", "/"],
            ["Features", "/features"],
            ["UI", "/feature-section"],
            ["Testimonials", "/testimonial"],
            ["Pricing", "/pricing"],
            ["Gallery", "/gallery"],
            ["Blog", "/blog"],
            ["Counter", "/counter"],
            ["Users", "/users"],
            ["Todo", "/todo"],
            ["Contact", "/contact"],
            ["Students", "/students"],
            ["Shop", "/shop"],
            ["Wishlist", "/wishlist"],
            ["Tailwind", "/custom-card"],
          ].map(([name, path]) => (
            <NavLink
              key={name}
              to={path}
              onClick={() => setMenuOpen(false)}
            >
              {name}
            </NavLink>
          ))}

          <button
            onClick={toggleTheme}
            className="mt-2 bg-white text-blue-600 py-2 rounded-lg"
          >
            {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
          </button>

        </div>
      )}
    </nav>
  );
}

export default Navbar;