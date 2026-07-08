function Blog() {
  return (
    <section className="min-h-screen bg-gray-100 py-16 px-6">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-10">

        {/* Category */}
        <p className="text-blue-600 font-semibold uppercase tracking-wider mb-3">
          Technology
        </p>

        {/* Title */}
        <h1 className="text-5xl font-extrabold text-gray-800 mb-4 leading-tight">
          Building Modern Web Applications with React
        </h1>

        {/* Subtitle */}
        <h2 className="text-2xl text-gray-600 mb-6">
          Learn how React helps developers create fast,
          reusable and scalable web applications.
        </h2>

        {/* Author */}
        <div className="flex items-center gap-4 mb-10">

          <img
            src="https://i.pravatar.cc/100?img=8"
            alt="Author"
            className="w-14 h-14 rounded-full"
          />

          <div>
            <p className="font-bold text-gray-800">
              Vishwas K R
            </p>

            <p className="text-gray-500">
              July 2026 · 5 min read
            </p>
          </div>

        </div>

        {/* Paragraph 1 */}
        <p className="text-gray-700 text-lg leading-9 mb-8">
          React has become one of the most popular JavaScript
          libraries for building user interfaces. Its
          component-based architecture enables developers to
          create reusable UI elements that simplify application
          development and maintenance. Whether you're building a
          personal portfolio, an e-commerce website, or a large
          enterprise dashboard, React provides the flexibility
          and performance needed for modern web applications.
        </p>

        {/* Paragraph 2 */}
        <p className="text-gray-700 text-lg leading-9 mb-8">
          Combining React with Tailwind CSS further enhances the
          development experience by allowing developers to build
          responsive and visually appealing interfaces quickly.
          Features such as React Router, Context API, Hooks, and
          reusable components make it easier to manage complex
          applications while keeping the code clean and
          maintainable.
        </p>

        {/* Paragraph 3 */}
        <p className="text-gray-700 text-lg leading-9">
          As web technologies continue to evolve, mastering
          React and modern frontend development practices will
          open opportunities in software engineering, frontend
          development, and full-stack application development.
          Continuous learning and building projects remain the
          best way to strengthen these skills.
        </p>

      </div>
    </section>
  );
}

export default Blog;