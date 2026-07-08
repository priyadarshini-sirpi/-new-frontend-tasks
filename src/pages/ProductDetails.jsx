import { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import CartContext from "../context/CartContext";
import products from "../data/products";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { addToCart } = useContext(CartContext);

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-100">
        <h2 className="text-2xl md:text-3xl font-bold text-red-600">
          Product Not Found
        </h2>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10">

      <div className="max-w-6xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">

        {/* Product Image */}
        <div className="flex items-center justify-center bg-gray-50 p-8">

          <img
            src={product.image}
            alt={product.name}
            className="w-60 sm:w-72 md:w-80 lg:w-96 object-contain hover:scale-105 transition-transform duration-500"
          />

        </div>

        {/* Product Details */}
        <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">

          {/* Back Button */}
          <button
            onClick={() => navigate(-1)}
            className="
              w-full
              sm:w-fit
              bg-blue-600
              hover:bg-blue-700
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
              mb-8
            "
          >
            ⬅ Back to Shop
          </button>

          {/* Product Name */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            {product.name}
          </h1>

          {/* Price */}
          <h2 className="text-2xl sm:text-3xl font-bold text-blue-600 mb-4">
            ₹{product.price}
          </h2>

          {/* Rating */}
          <div className="text-yellow-500 text-2xl mb-5">
            ⭐⭐⭐⭐⭐
          </div>

          {/* Description */}
          <p className="text-gray-600 text-base sm:text-lg leading-8 mb-8">
            {product.description}
          </p>

          {/* Add to Cart Button */}
          <button
            onClick={() => addToCart(product)}
            className="
              w-full
              sm:w-fit
              bg-green-600
              hover:bg-green-700
              text-white
              px-8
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
            🛒 Add to Cart
          </button>

        </div>

      </div>

    </section>
  );
}

export default ProductDetails;