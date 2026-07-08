function Button({
  children,
  type = "button",
  onClick,
  disabled = false,
  variant = "primary",
  className = "",
}) {
  const baseClasses =
    "w-full sm:w-auto px-5 sm:px-6 md:px-8 py-3 text-sm sm:text-base font-semibold rounded-lg transition-all duration-300 hover:scale-105 active:scale-95 shadow-md";

  const variants = {
    primary:
      "bg-blue-600 text-white hover:bg-blue-700",

    secondary:
      "bg-white text-indigo-700 hover:bg-gray-100",

    success:
      "bg-green-600 text-white hover:bg-green-700",

    danger:
      "bg-red-600 text-white hover:bg-red-700",

    pink:
      "bg-pink-600 text-white hover:bg-pink-700",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        ${baseClasses}
        ${
          disabled
            ? "bg-gray-400 cursor-not-allowed hover:scale-100"
            : variants[variant]
        }
        ${className}
      `}
    >
      {children}
    </button>
  );
}

export default Button;