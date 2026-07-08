import { BrowserRouter, Routes, Route } from "react-router-dom";

// Layout
import Layout from "./layouts/Layout";

// Context
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import { ThemeProvider } from "./context/ThemeContext";

// Pages
import Home from "./pages/Home";
import Features from "./pages/Features";
import FeatureSection from "./pages/FeatureSection";
import Testimonial from "./pages/Testimonial";
import Pricing from "./pages/Pricing";
import Gallery from "./pages/Gallery";
import Blog from "./pages/Blog";
import CounterPage from "./pages/CounterPage";
import UsersPage from "./pages/UsersPage";
import TodoPage from "./pages/TodoPage";
import Contact from "./pages/Contact";
import StudentCRUD from "./pages/StudentCRUD";
import Shop from "./pages/Shop";
import ProductDetails from "./pages/ProductDetails";
import Wishlist from "./pages/Wishlist";
import CustomCardPage from "./pages/CustomCardPage";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <ThemeProvider>
      <WishlistProvider>
        <CartProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Layout />}>

                {/* Home */}
                <Route index element={<Home />} />

                {/* UI Pages */}
                <Route path="features" element={<Features />} />

                <Route
                  path="feature-section"
                  element={<FeatureSection />}
                />

                <Route
                  path="testimonial"
                  element={<Testimonial />}
                />

                <Route
                  path="pricing"
                  element={<Pricing />}
                />

                <Route
                  path="gallery"
                  element={<Gallery />}
                />

                {/* NEW Blog Page */}
                <Route
                  path="blog"
                  element={<Blog />}
                />

                {/* React Practice */}
                <Route
                  path="counter"
                  element={<CounterPage />}
                />

                <Route
                  path="users"
                  element={<UsersPage />}
                />

                <Route
                  path="todo"
                  element={<TodoPage />}
                />

                <Route
                  path="contact"
                  element={<Contact />}
                />

                <Route
                  path="students"
                  element={<StudentCRUD />}
                />

                {/* Shop */}
                <Route
                  path="shop"
                  element={<Shop />}
                />

                <Route
                  path="shop/:id"
                  element={<ProductDetails />}
                />

                {/* Wishlist */}
                <Route
                  path="wishlist"
                  element={<Wishlist />}
                />

                {/* Tailwind Demo */}
                <Route
                  path="custom-card"
                  element={<CustomCardPage />}
                />

              </Route>

              {/* 404 */}
              <Route
                path="*"
                element={<NotFound />}
              />
            </Routes>
          </BrowserRouter>
        </CartProvider>
      </WishlistProvider>
    </ThemeProvider>
  );
}

export default App;