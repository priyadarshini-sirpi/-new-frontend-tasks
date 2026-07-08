import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="p-10 text-center">
      <h2 className="text-3xl font-bold mb-6">
        Count: {count}
      </h2>

      <button
        onClick={() => setCount(count + 1)}
        className="bg-blue-500 text-white px-6 py-2 rounded-lg"
      >
        Increase
      </button>
    </div>
  );
}

export default Counter;