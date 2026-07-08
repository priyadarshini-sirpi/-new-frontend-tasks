import { useState } from "react";

function Testimonial() {
  const [selectedTestimonial, setSelectedTestimonial] = useState(null);

  const testimonials = [
    {
      id: 1,
      name: "John Doe",
      role: "Frontend Developer",
      image: "https://i.pravatar.cc/150?img=11",
      rating: "⭐⭐⭐⭐⭐",
      review:
        "Amazing React project! The UI is clean, responsive, and very easy to use.",
      fullReview:
        "Amazing React project! The UI is clean, responsive, and very easy to use. I built a full dashboard using these components in half the usual time. The Tailwind CSS utility setup made custom theming seamless across mobile and desktop devices.",
      project: "E-Commerce Analytics Platform",
    },
    {
      id: 2,
      name: "Sarah Wilson",
      role: "UI Designer",
      image: "https://i.pravatar.cc/150?img=5",
      rating: "⭐⭐⭐⭐⭐",
      review:
        "Loved the Tailwind CSS design. Everything looks modern and professional.",
      fullReview:
        "Loved the Tailwind CSS design. Everything looks modern and professional. Every interaction feels snappy and well-crafted. Our clients consistently praise the visual polish and mobile responsiveness across all viewport sizes.",
      project: "SaaS Marketing Suite",
    },
    {
      id: 3,
      name: "Michael Smith",
      role: "Software Engineer",
      image: "https://i.pravatar.cc/150?img=15",
      rating: "⭐⭐⭐⭐⭐",
      review:
        "Very responsive website with reusable React components. Great work!",
      fullReview:
        "Very responsive website with reusable React components. Great work! Integrating this codebase into our production pipeline was effortless thanks to clean component boundaries and well-structured state management.",
      project: "Enterprise Workflow Portal",
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-r from-blue-50 to-indigo-100 py-16 px-6">

      {/* Heading */}
      <div className="text-center mb-14">

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800">
          Testimonials
        </h1>

        <p className="mt-4 text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
          Hear what our happy customers have to say about our
          React and Tailwind CSS projects.
        </p>

      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

        {testimonials.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-lg p-8 text-center hover:-translate-y-3 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              {/* Avatar */}
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-24 rounded-full border-4 border-blue-500 mx-auto mb-5"
              />

              {/* Name */}
              <h2 className="text-2xl font-bold text-gray-800">
                {item.name}
              </h2>

              {/* Role */}
              <p className="text-blue-600 font-semibold mt-2 mb-3">
                {item.role}
              </p>

              {/* Rating */}
              <div className="text-yellow-400 text-2xl mb-4">
                {item.rating}
              </div>

              {/* Review */}
              <p className="text-gray-600 italic leading-7 mb-8">
                "{item.review}"
              </p>
            </div>

            {/* Responsive Button */}
            <button
              onClick={() => setSelectedTestimonial(item)}
              className="
                w-full
                sm:w-auto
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
                cursor-pointer
              "
            >
              Read More
            </button>

          </div>
        ))}

      </div>

      {/* Full Testimonial Modal */}
      {selectedTestimonial && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-8 relative animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setSelectedTestimonial(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-2xl font-bold p-2 cursor-pointer leading-none"
              aria-label="Close modal"
            >
              ×
            </button>

            <div className="text-center">
              <img
                src={selectedTestimonial.image}
                alt={selectedTestimonial.name}
                className="w-24 h-24 rounded-full border-4 border-blue-500 mx-auto mb-4"
              />
              <h3 className="text-2xl font-bold text-gray-800">
                {selectedTestimonial.name}
              </h3>
              <p className="text-blue-600 font-semibold">
                {selectedTestimonial.role}
              </p>
              <p className="text-xs text-gray-500 mt-1 font-medium">
                Project: {selectedTestimonial.project}
              </p>
              <div className="text-yellow-400 text-xl my-3">
                {selectedTestimonial.rating}
              </div>
              <p className="text-gray-700 text-left leading-relaxed mt-4 bg-blue-50/60 p-4 rounded-xl border border-blue-100">
                "{selectedTestimonial.fullReview}"
              </p>
            </div>

            <div className="mt-6 text-center">
              <button
                onClick={() => setSelectedTestimonial(null)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-lg transition duration-200 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Testimonial;