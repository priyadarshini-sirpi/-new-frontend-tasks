import {
  ShieldCheck,
  Rocket,
  Smartphone,
} from "lucide-react";

function FeatureSection() {
  const features = [
    {
      icon: <Rocket size={45} />,
      title: "Fast Performance",
      description:
        "Lightning fast React application with optimized components.",
    },
    {
      icon: <ShieldCheck size={45} />,
      title: "Secure",
      description:
        "Protected with modern authentication and best security practices.",
    },
    {
      icon: <Smartphone size={45} />,
      title: "Responsive",
      description:
        "Looks perfect on Mobile, Tablet and Desktop devices.",
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-r from-primary to-accent text-white py-20 px-10">
      <h1 className="text-5xl font-bold text-center mb-5">
        Why Choose Us?
      </h1>

      <p className="text-center text-lg mb-16">
        Modern UI built completely using Tailwind CSS.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        {features.map((feature, index) => (

          <div
            key={index}
            className="bg-white text-gray-900 rounded-xl shadow-xl p-8 hover:-translate-y-3 hover:shadow-2xl transition duration-300"
          >

            <div className="text-primary mb-5">
              {feature.icon}
            </div>

            <h2 className="text-2xl font-bold mb-3">
              {feature.title}
            </h2>

            <p className="text-gray-600">
              {feature.description}
            </p>

          </div>

        ))}

      </div>
    </section>
  );
}

export default FeatureSection;