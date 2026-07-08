import { Link } from "react-router-dom";
import { useContext } from "react";
import WishlistContext from "../context/WishlistContext";

function ProductCard({ product, addToCart }) {
  const { addToWishlist } = useContext(WishlistContext);

  return (
    <div className="bg-white rounded-xl shadow-lg p-5 text-center hover:shadow-2xl hover:-translate-y-2 transition duration-300">

      {/* Product Image */}
      <Link
        to={`/shop/${product.id}`}
        className="text-black no-underline"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-44 h-44 object-contain mx-auto mb-4"
        />

        <h3 className="text-xl font-bold">
          {product.name}
        </h3>
      </Link>

      <p className="text-2xl font-bold text-blue-600 my-4">
        ₹{product.price}
      </p>

      <button
        onClick={() => addToCart(product)}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition"
      >
        🛒 Add to Cart
      </button>

      <button
        onClick={() => addToWishlist(product)}
        className="w-full mt-3 bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-lg transition"
      >
        ❤️ Add to Wishlist
      </button>
    </div>
  );
}

export default ProductCard;