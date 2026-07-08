import { useState } from "react";

function HighlightSection() {
  const [activeModal, setActiveModal] = useState(null);

  return (
    <section
      id="highlight-section"
      className="py-16 md:py-24 px-6 text-center text-white relative"
      style={{
        background:
          "linear-gradient(135deg, var(--color-brand), var(--color-brand-light))",
      }}
    >
      <div className="max-w-4xl mx-auto">

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 leading-tight">
          Build Modern React Applications
        </h2>

        {/* Description */}
        <p className="text-base sm:text-lg md:text-xl leading-7 md:leading-8 opacity-95 mb-10 max-w-3xl mx-auto">
          Learn React, Tailwind CSS, Hooks, Context API,
          Routing, and build beautiful responsive web
          applications with industry-standard practices.
        </p>

        {/* Responsive Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">

          <button
            onClick={() => setActiveModal("getStarted")}
            className="
              w-full
              sm:w-auto
              bg-white
              text-indigo-700
              px-8
              py-3
              rounded-xl
              font-bold
              text-base
              md:text-lg
              shadow-lg
              hover:bg-gray-100
              hover:scale-105
              active:scale-95
              transition-all
              duration-300
              cursor-pointer
            "
          >
            Get Started
          </button>

          <button
            onClick={() => setActiveModal("learnMore")}
            className="
              w-full
              sm:w-auto
              border-2
              border-white
              bg-transparent
              text-white
              px-8
              py-3
              rounded-xl
              font-bold
              text-base
              md:text-lg
              hover:bg-white
              hover:text-indigo-700
              hover:scale-105
              active:scale-95
              transition-all
              duration-300
              cursor-pointer
            "
          >
            Learn More
          </button>

        </div>

      </div>

      {/* Get Started Modal */}
      {activeModal === "getStarted" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 text-gray-800">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative animate-in fade-in zoom-in-95 duration-200 text-left">
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-2xl font-bold p-2 cursor-pointer leading-none"
              aria-label="Close modal"
            >
              ×
            </button>

            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              ⚡ Get Started Building
            </h3>
            <p className="text-gray-600 text-sm mb-6">
              Pick where you want to start building with this workspace template:
            </p>

            <div className="space-y-3 mb-6">
              <div className="p-4 rounded-xl border border-gray-200 bg-gray-50 hover:border-indigo-500 transition">
                <h4 className="font-bold text-indigo-700">1. Explore Component Examples</h4>
                <p className="text-xs text-gray-600 mt-1">Check out UI components like Cards, Pricing, & Testimonials.</p>
              </div>
              <div className="p-4 rounded-xl border border-gray-200 bg-gray-50 hover:border-indigo-500 transition">
                <h4 className="font-bold text-indigo-700">2. Practice Hooks & State</h4>
                <p className="text-xs text-gray-600 mt-1">Experiment with Counter, Users API directory, & Todo exercises.</p>
              </div>
            </div>

            <button
              onClick={() => setActiveModal(null)}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-lg transition cursor-pointer shadow"
            >
              Let's Go!
            </button>
          </div>
        </div>
      )}

      {/* Learn More Modal */}
      {activeModal === "learnMore" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 text-gray-800">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative animate-in fade-in zoom-in-95 duration-200 text-left">
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-2xl font-bold p-2 cursor-pointer leading-none"
              aria-label="Close modal"
            >
              ×
            </button>

            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              📚 About This Template
            </h3>
            <p className="text-gray-600 text-sm mb-5">
              Built with modern industry-standard practices:
            </p>

            <ul className="space-y-2.5 text-sm text-gray-700 mb-6">
              <li className="flex items-center gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span><strong>React 19:</strong> Functional components & hooks</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span><strong>Tailwind CSS 4:</strong> Utility-first responsive design</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span><strong>React Router v7:</strong> Multi-page client routing</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-600 font-bold">✓</span>
                <span><strong>Context API:</strong> Global theme, cart, & wishlist state</span>
              </li>
            </ul>

            <button
              onClick={() => setActiveModal(null)}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-lg transition cursor-pointer shadow"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default HighlightSection;