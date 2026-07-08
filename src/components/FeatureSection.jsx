function FeatureSection() {
  return (
    <section className="p-10">
      <h2 className="text-3xl font-bold text-center mb-10">
        Why Choose Us?
      </h2>

      <div className="grid grid-cols-3 gap-6">
        <div className="border rounded-lg p-6 shadow">
          <h3 className="text-xl font-bold mb-3">🚀 Fast</h3>
          <p>
            Build modern applications quickly with React and Tailwind CSS.
          </p>
        </div>

        <div className="border rounded-lg p-6 shadow">
          <h3 className="text-xl font-bold mb-3">🔒 Secure</h3>
          <p>
            Keep your applications secure using modern best practices.
          </p>
        </div>

        <div className="border rounded-lg p-6 shadow">
          <h3 className="text-xl font-bold mb-3">💻 Responsive</h3>
          <p>
            Your website works perfectly on mobile, tablet, and desktop.
          </p>
        </div>
      </div>
    </section>
  );
}

export default FeatureSection;