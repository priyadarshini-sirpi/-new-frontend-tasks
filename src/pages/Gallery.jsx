import laptop from "../assets/laptop.png";
import mobile from "../assets/mobile.png";
import headphones from "../assets/headphones.png";
import keyboard from "../assets/keyboard.png";

const images = [
  {
    id: 1,
    src: laptop,
    title: "Laptop",
  },
  {
    id: 2,
    src: mobile,
    title: "Mobile",
  },
  {
    id: 3,
    src: headphones,
    title: "Headphones",
    featured: true,
  },
  {
    id: 4,
    src: keyboard,
    title: "Keyboard",
  },
];

function Gallery() {
  return (
    <section className="min-h-screen bg-gradient-to-r from-blue-50 to-indigo-100 py-16 px-6">
      
      {/* Heading */}
      <h1 className="text-5xl font-bold text-center text-gray-800 mb-4">
        Image Gallery
      </h1>

      <p className="text-center text-gray-600 text-lg mb-12">
        Explore our premium collection of electronic products.
      </p>

      {/* Gallery */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        {images.map((image) => (
          <div
            key={image.id}
            className={`group overflow-hidden rounded-2xl shadow-lg bg-white hover:shadow-2xl transition duration-300
              ${image.featured ? "lg:col-span-2" : ""}
            `}
          >
            <img
              src={image.src}
              alt={image.title}
              className="w-full h-72 object-cover group-hover:scale-110 transition duration-500"
            />

            <div className="p-4">
              <h2 className="text-xl font-bold text-center text-gray-800">
                {image.title}
              </h2>
            </div>
          </div>
        ))}

      </div>
    </section>
  );
}

export default Gallery;