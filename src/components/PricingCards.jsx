import Card from "./Card";

function PricingCards() {
  return (
    <section className="p-10">
      <h2 className="text-3xl font-bold text-center mb-10">
        Choose Your Plan
      </h2>

      <div className="grid grid-cols-3 gap-8">
        <Card
          title="Basic"
          price="₹499"
          features={["HTML", "CSS", "JavaScript"]}
        />

        <Card
          title="Pro"
          price="₹999"
          features={["React", "Tailwind", "Git"]}
        />

        <Card
          title="Premium"
          price="₹1499"
          features={["React", "Node.js", "MongoDB"]}
        />
      </div>
    </section>
  );
}

export default PricingCards;