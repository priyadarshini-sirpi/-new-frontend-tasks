import { useContext } from "react";
import WishlistContext from "../context/WishlistContext";

function Wishlist() {
  const {
    wishlist,
    removeFromWishlist,
  } = useContext(WishlistContext);

  return (
    <section className="min-h-screen bg-slate-100 p-8">
      <h1 className="text-4xl font-bold text-center mb-10">
        ❤️ My Wishlist
      </h1>

      {wishlist.length === 0 ? (
        <div className="flex justify-center items-center h-96">
          <h2 className="text-2xl font-semibold text-gray-500">
            Your wishlist is empty.
          </h2>
        </div>
      ) : (
        <div className="space-y-6">
          {wishlist.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-lg p-6 flex flex-col md:flex-row items-center gap-6 hover:shadow-2xl transition duration-300"
            >
              {/* Product Image */}
              <img
                src={item.image}
                alt={item.name}
                className="w-32 h-32 object-contain rounded-lg"
              />

              {/* Product Details */}
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-2">
                  {item.name}
                </h2>

                <p className="text-gray-600 mb-2">
                  <span className="font-semibold">
                    Category:
                  </span>{" "}
                  {item.category}
                </p>

                <h3 className="text-2xl font-bold text-blue-600 mb-3">
                  ₹{item.price}
                </h3>

                <p className="text-gray-600 leading-7">
                  {item.description}
                </p>
              </div>

              {/* Remove Button */}
              <button
                onClick={() =>
                  removeFromWishlist(item.id)
                }
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg transition"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Wishlist;