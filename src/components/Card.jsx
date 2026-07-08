function Card({ title, price, features }) {
  return (
    <div className="border rounded-lg shadow-lg p-6 text-center">
      <h3 className="text-2xl font-bold">{title}</h3>

      <p className="text-3xl font-bold my-4">{price}</p>

      <ul className="mb-6">
        {features.map((feature, index) => (
          <li key={index}>✅ {feature}</li>
        ))}
      </ul>

      <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
        Buy Now
      </button>
    </div>
  );
}

export default Card;