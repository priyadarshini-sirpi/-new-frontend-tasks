import { useState } from "react";

function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setLoading(true);

    setTimeout(() => {
      alert("Message submitted successfully!");

      setLoading(false);

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    }, 2000);
  };

  return (
    <section className="min-h-screen bg-gradient-to-r from-blue-50 via-indigo-100 to-purple-100 py-12 md:py-20 px-4 sm:px-6">

      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-2xl p-6 sm:p-8 md:p-10">

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center text-gray-800">
          Contact Us
        </h2>

        <p className="text-center text-gray-600 mt-3 mb-10 text-sm sm:text-base">
          We'd love to hear from you. Fill out the form below.
        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          {/* Name */}
          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
              className="w-full rounded-xl border border-gray-300 px-4 py-3
              focus:outline-none
              focus:ring-4
              focus:ring-blue-300
              focus:border-blue-600
              transition-all"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              className="w-full rounded-xl border border-gray-300 px-4 py-3
              focus:outline-none
              focus:ring-4
              focus:ring-blue-300
              focus:border-blue-600
              transition-all"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Message
            </label>

            <textarea
              rows="5"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your message..."
              required
              className="w-full rounded-xl border border-gray-300 px-4 py-3 resize-none
              focus:outline-none
              focus:ring-4
              focus:ring-blue-300
              focus:border-blue-600
              transition-all"
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-center">

            <button
              type="submit"
              disabled={loading}
              className={`

                w-full
                sm:w-auto

                px-10
                py-3

                rounded-xl
                font-semibold
                text-white

                shadow-lg

                transition-all
                duration-300

                ${
                  loading
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700 hover:scale-105 active:scale-95"
                }

              `}
            >
              {loading ? "Sending..." : "Submit"}
            </button>

          </div>

        </form>

      </div>

    </section>
  );
}

export default ContactForm;