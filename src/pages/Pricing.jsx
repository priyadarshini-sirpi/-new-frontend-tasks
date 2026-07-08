import { useState } from "react";

function Pricing() {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [confirmedPlan, setConfirmedPlan] = useState(null);

  const plans = [
    {
      id: 1,
      name: "Basic",
      price: "₹299",
      duration: "/month",
      color: "border-blue-500",
      button: "bg-blue-600 hover:bg-blue-700",
      features: [
        "✔ 5 Projects",
        "✔ 10 GB Storage",
        "✔ Email Support",
        "✔ Community Access",
      ],
    },
    {
      id: 2,
      name: "Pro",
      price: "₹699",
      duration: "/month",
      popular: true,
      color: "border-green-500",
      button: "bg-green-600 hover:bg-green-700",
      features: [
        "✔ Unlimited Projects",
        "✔ 100 GB Storage",
        "✔ Priority Support",
        "✔ Team Collaboration",
      ],
    },
    {
      id: 3,
      name: "Enterprise",
      price: "₹1499",
      duration: "/month",
      color: "border-purple-500",
      button: "bg-purple-600 hover:bg-purple-700",
      features: [
        "✔ Unlimited Storage",
        "✔ Dedicated Manager",
        "✔ 24/7 Support",
        "✔ Advanced Analytics",
      ],
    },
  ];

  const handleConfirm = () => {
    setConfirmedPlan(selectedPlan);
    setSelectedPlan(null);
  };

  return (
    <section className="min-h-screen bg-gray-100 py-16 px-6 relative">
      <h1 className="text-5xl font-bold text-center mb-4">
        Pricing Plans
      </h1>

      <p className="text-center text-gray-600 mb-8">
        Choose the perfect plan for your needs.
      </p>

      {/* Confirmed Plan Banner */}
      {confirmedPlan && (
        <div className="max-w-2xl mx-auto mb-10 bg-green-600 text-white p-4 rounded-xl shadow-lg flex items-center justify-between animate-in fade-in slide-in-from-top-4 duration-300">
          <span className="font-semibold text-sm sm:text-base">
            🎉 You have selected the <strong className="underline">{confirmedPlan.name} Plan</strong> ({confirmedPlan.price}{confirmedPlan.duration})!
          </span>
          <button
            onClick={() => setConfirmedPlan(null)}
            className="text-white hover:bg-green-700 px-3 py-1 rounded-lg text-sm font-bold cursor-pointer transition"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`relative bg-white rounded-2xl shadow-lg border-2 ${plan.color} ${
              confirmedPlan?.id === plan.id ? "ring-4 ring-green-500/30" : ""
            } p-8 flex flex-col hover:shadow-2xl hover:-translate-y-2 transition duration-300`}
          >
            {plan.popular && (
              <span className="absolute top-4 right-4 bg-green-500 text-white text-xs px-3 py-1 rounded-full">
                Most Popular
              </span>
            )}

            <h2 className="text-3xl font-bold text-center">
              {plan.name}
            </h2>

            <div className="text-center my-6">
              <span className="text-5xl font-bold">
                {plan.price}
              </span>

              <span className="text-gray-500">
                {plan.duration}
              </span>
            </div>

            <ul className="space-y-3 flex-grow">
              {plan.features.map((feature, index) => (
                <li key={index} className="text-gray-700">
                  {feature}
                </li>
              ))}
            </ul>

            <button
              onClick={() => setSelectedPlan(plan)}
              className={`mt-8 text-white py-3 rounded-lg font-semibold transition hover:scale-105 active:scale-95 cursor-pointer shadow-md ${plan.button}`}
            >
              {confirmedPlan?.id === plan.id ? "Current Plan ✓" : "Choose Plan"}
            </button>
          </div>
        ))}
      </div>

      {/* Plan Selection Modal */}
      {selectedPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative animate-in fade-in zoom-in-95 duration-200 text-center">
            <button
              onClick={() => setSelectedPlan(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-2xl font-bold p-2 cursor-pointer leading-none"
              aria-label="Close modal"
            >
              ×
            </button>

            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              Confirm Your Selection
            </h3>
            <p className="text-gray-600 text-sm mb-6">
              You are about to choose the following subscription plan:
            </p>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 mb-6">
              <h4 className="text-xl font-bold text-gray-900">
                {selectedPlan.name} Plan
              </h4>
              <div className="text-3xl font-extrabold text-blue-600 my-2">
                {selectedPlan.price}
                <span className="text-base font-normal text-gray-500">
                  {selectedPlan.duration}
                </span>
              </div>
              <ul className="text-sm text-gray-600 space-y-1.5 text-left mt-4">
                {selectedPlan.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleConfirm}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-4 rounded-lg transition cursor-pointer shadow"
              >
                Confirm Plan
              </button>
              <button
                onClick={() => setSelectedPlan(null)}
                className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2.5 px-4 rounded-lg transition cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Pricing;