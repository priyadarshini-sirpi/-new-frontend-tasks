function CustomCard() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="w-[350px] p-[30px] rounded-[20px] bg-white shadow-[0_10px_30px_rgba(0,0,0,0.15)] hover:scale-105 transition-all duration-300">
        <img
          src="https://picsum.photos/350/220"
          alt="Random"
          className="rounded-[15px]"
        />

        <h2 className="text-[28px] font-bold mt-[20px] text-[#2563eb]">
          Tailwind Arbitrary Values
        </h2>

        <p className="mt-[15px] text-[17px] text-gray-600 leading-[30px]">
          This card demonstrates custom width, padding, border radius,
          shadow, font size, colors, and spacing using Tailwind CSS
          arbitrary values.
        </p>

        <button className="mt-[25px] w-full py-[12px] rounded-[12px] bg-[#2563eb] text-white hover:bg-[#1d4ed8] transition-all duration-300">
          Learn More
        </button>
      </div>
    </div>
  );
}

export default CustomCard;