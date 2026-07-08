import { useContext, useState } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import CartContext from "../context/CartContext";

function Shop() {
  const {
    cart,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeProduct,
  } = useContext(CartContext);

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [category, setCategory] = useState("All");

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const filteredProducts = [...products]
    .filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" ||
        product.category === category;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === "low-high") return a.price - b.price;
      if (sortBy === "high-low") return b.price - a.price;
      if (sortBy === "a-z") return a.name.localeCompare(b.name);
      if (sortBy === "z-a") return b.name.localeCompare(a.name);
      return 0;
    });

  return (
    <section className="min-h-screen bg-slate-100 px-4 py-10">

      {/* Heading */}
      <div className="text-center mb-10">

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
          🛒 Mini E-Commerce Store
        </h1>

        <p className="text-gray-600 mt-3">
          Browse products and manage your shopping cart.
        </p>

      </div>

      {/* Cart Summary */}
      <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col md:flex-row justify-between items-center gap-4 mb-10">

        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold">
            🛍️ Cart Items
          </h2>

          <p className="text-gray-600">
            {totalItems} Items
          </p>
        </div>

        <div className="text-center md:text-right">
          <h2 className="text-3xl font-bold text-blue-600">
            ₹{totalPrice}
          </h2>

          <p className="text-gray-500">
            Total Price
          </p>
        </div>

      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">

        <input
          type="text"
          placeholder="🔍 Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
        />

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
        >
          <option value="">Sort Products</option>
          <option value="low-high">
            Price: Low → High
          </option>
          <option value="high-low">
            Price: High → Low
          </option>
          <option value="a-z">
            Name: A → Z
          </option>
          <option value="z-a">
            Name: Z → A
          </option>
        </select>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
        >
          <option value="All">
            All Categories
          </option>

          <option value="Electronics">
            Electronics
          </option>

          <option value="Accessories">
            Accessories
          </option>
        </select>

      </div>

      {/* Products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8">

        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
          />
        ))}

      </div>

      {/* Shopping Cart */}
      <div className="mt-16 bg-white rounded-2xl shadow-xl p-6">

        <h2 className="text-3xl font-bold mb-8">
          🛒 Shopping Cart
        </h2>

        {cart.length === 0 ? (

          <p className="text-center text-gray-500 text-lg">
            Your cart is empty.
          </p>

        ) : (

          cart.map((item) => (

            <div
              key={item.id}
              className="flex flex-col lg:flex-row justify-between items-center border-b py-6 gap-6"
            >

              <div className="text-center lg:text-left flex-1">

                <h3 className="text-2xl font-bold">
                  {item.name}
                </h3>

                <p className="text-gray-600 mt-2">
                  Category: {item.category}
                </p>

                <p className="text-blue-600 font-semibold mt-2">
                  ₹{item.price}
                </p>

                {/* Quantity */}
                <div className="flex justify-center lg:justify-start items-center gap-3 my-4">

                  <button
                    onClick={() =>
                      decreaseQuantity(item.id)
                    }
                    className="w-10 h-10 rounded-lg bg-red-500 hover:bg-red-600 text-white font-bold transition"
                  >
                    −
                  </button>

                  <span className="text-xl font-bold">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() =>
                      increaseQuantity(item.id)
                    }
                    className="w-10 h-10 rounded-lg bg-green-500 hover:bg-green-600 text-white font-bold transition"
                  >
                    +
                  </button>

                </div>

                <p className="font-semibold text-lg">
                  Subtotal : ₹
                  {item.price * item.quantity}
                </p>

              </div>

              <button
                onClick={() =>
                  removeProduct(item.id)
                }
                className="
                  w-full
                  sm:w-auto
                  bg-red-600
                  hover:bg-red-700
                  text-white
                  px-6
                  py-3
                  rounded-lg
                  font-semibold
                  shadow-md
                  hover:scale-105
                  active:scale-95
                  transition-all
                  duration-300
                "
              >
                Remove
              </button>

            </div>

          ))

        )}

      </div>

    </section>
  );
}

export default Shop;