import { useEffect, useState } from "react";

function Welcome() {
  const [showLearningModal, setShowLearningModal] = useState(false);

  useEffect(() => {
    console.log("Welcome Component Loaded!");
  }, []);

  const handleStartLearning = () => {
    setShowLearningModal(true);
  };

  const handleScrollToSection = () => {
    setShowLearningModal(false);
    const section = document.getElementById("highlight-section");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="bg-background min-h-screen flex items-center justify-center p-4 sm:p-8 md:p-18">
      <div className="bg-white rounded-card shadow-card p-6 sm:p-8 md:p-10 w-full max-w-2xl text-center hover:shadow-hover transition-all duration-300">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-primary mb-4 sm:mb-6">
          Welcome to React Hooks 🚀
        </h2>

        <p className="font-body text-secondary text-sm sm:text-base md:text-lg leading-6 sm:leading-8">
          Congratulations! You have successfully learned the basics of React,
          including components, props, state, hooks, routing, and custom hooks.
          Keep practicing by building projects to strengthen your React skills.
        </p>

        <button
          onClick={handleStartLearning}
          className="mt-6 sm:mt-8 w-full sm:w-auto bg-primary text-white px-6 sm:px-8 py-3 sm:py-3.5 text-sm sm:text-base md:text-lg font-semibold rounded-button shadow-md hover:shadow-lg hover:bg-accent hover:scale-105 active:scale-95 focus:outline-none focus:ring-4 focus:ring-primary/30 transition-all duration-300 cursor-pointer"
        >
          Start Learning
        </button>
      </div>

      {/* Start Learning Interactive Modal */}
      {showLearningModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-8 relative animate-in fade-in zoom-in-95 duration-200 text-center">
            <button
              onClick={() => setShowLearningModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-2xl font-bold p-2 cursor-pointer leading-none"
              aria-label="Close modal"
            >
              ×
            </button>

            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              🚀 Ready to Start Learning?
            </h3>
            <p className="text-gray-600 text-sm sm:text-base mb-6">
              Here are the core concepts you will master in our modern React curriculum:
            </p>

            <div className="grid grid-cols-2 gap-3 text-left mb-6">
              <div className="p-3 bg-blue-50 border border-blue-100 rounded-xl">
                <h4 className="font-bold text-blue-700 text-sm">Hooks & State</h4>
                <p className="text-xs text-gray-600 mt-1">useState, useEffect, custom hooks</p>
              </div>
              <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-xl">
                <h4 className="font-bold text-indigo-700 text-sm">Routing</h4>
                <p className="text-xs text-gray-600 mt-1">React Router v7, nested layouts</p>
              </div>
              <div className="p-3 bg-purple-50 border border-purple-100 rounded-xl">
                <h4 className="font-bold text-purple-700 text-sm">Tailwind CSS v4</h4>
                <p className="text-xs text-gray-600 mt-1">Responsive design & custom themes</p>
              </div>
              <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl">
                <h4 className="font-bold text-emerald-700 text-sm">API Integration</h4>
                <p className="text-xs text-gray-600 mt-1">Custom hooks & REST APIs</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleScrollToSection}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-4 rounded-lg transition cursor-pointer shadow"
              >
                Explore Course Section
              </button>
              <button
                onClick={() => setShowLearningModal(false)}
                className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2.5 px-4 rounded-lg transition cursor-pointer"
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

export default Welcome;