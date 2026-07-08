import { useState } from "react";
import useFetch from "../hooks/useFetch";
import LoadingSpinner from "./LoadingSpinner";

function Users({ darkMode }) {
  const [selectedUser, setSelectedUser] = useState(null);

  const {
    data: users,
    loading,
    error,
  } = useFetch(
    "https://jsonplaceholder.typicode.com/users"
  );

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <h2 className="text-2xl font-bold text-red-600">
          {error}
        </h2>
      </div>
    );
  }

  return (
    <section
      className={`min-h-screen py-12 md:py-16 px-4 sm:px-6 transition-all duration-300 ${
        darkMode
          ? "bg-gray-900 text-white"
          : "bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-100 text-black"
      }`}
    >
      {/* Heading */}
      <div className="text-center mb-12">

        <h1
          className={`text-3xl sm:text-4xl md:text-5xl font-extrabold ${
            darkMode
              ? "text-white"
              : "text-gray-800"
          }`}
        >
          Users Directory
        </h1>

        <p
          className={`mt-4 text-base sm:text-lg max-w-2xl mx-auto ${
            darkMode
              ? "text-gray-300"
              : "text-gray-600"
          }`}
        >
          Explore our users fetched from the
          JSONPlaceholder API.
        </p>

      </div>

      {/* Users Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">

        {users.map((user) => (
          <div
            key={user.id}
            className={`rounded-2xl shadow-xl p-6 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 ${
              darkMode
                ? "bg-gray-800"
                : "bg-white"
            }`}
          >

            {/* Avatar */}
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-full bg-blue-600 text-white flex items-center justify-center text-3xl font-bold shadow-lg">
                {user.name.charAt(0)}
              </div>
            </div>

            {/* Name */}
            <h2 className="text-2xl font-bold text-center text-blue-600 mb-5">
              {user.name}
            </h2>

            {/* Details */}
            <div
              className={`space-y-3 text-sm sm:text-base ${
                darkMode
                  ? "text-gray-300"
                  : "text-gray-700"
              }`}
            >
              <p>
                <span className="font-semibold">
                  📧 Email:
                </span>{" "}
                {user.email}
              </p>

              <p>
                <span className="font-semibold">
                  📞 Phone:
                </span>{" "}
                {user.phone}
              </p>

              <p>
                <span className="font-semibold">
                  🌐 Website:
                </span>{" "}
                {user.website}
              </p>

              <p>
                <span className="font-semibold">
                  🏢 Company:
                </span>{" "}
                {user.company.name}
              </p>

              <p>
                <span className="font-semibold">
                  📍 City:
                </span>{" "}
                {user.address.city}
              </p>
            </div>

            {/* Button */}
            <div className="mt-8 flex justify-center">

              <button
                onClick={() => setSelectedUser(user)}
                className="
                  w-full
                  sm:w-auto
                  px-6
                  py-3
                  bg-blue-600
                  hover:bg-blue-700
                  text-white
                  rounded-lg
                  font-semibold
                  shadow-md
                  hover:scale-105
                  active:scale-95
                  transition-all
                  duration-300
                  cursor-pointer
                "
              >
                View Profile
              </button>

            </div>

          </div>
        ))}

      </div>

      {/* User Profile Modal */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 text-gray-800">
          <div
            className={`rounded-2xl shadow-2xl max-w-lg w-full p-8 relative animate-in fade-in zoom-in-95 duration-200 text-left ${
              darkMode ? "bg-gray-800 text-white border border-gray-700" : "bg-white text-gray-800"
            }`}
          >
            <button
              onClick={() => setSelectedUser(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 text-2xl font-bold p-2 cursor-pointer leading-none"
              aria-label="Close modal"
            >
              ×
            </button>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-bold shadow">
                {selectedUser.name.charAt(0)}
              </div>
              <div>
                <h3 className="text-2xl font-bold">
                  {selectedUser.name}
                </h3>
                <p className="text-sm text-blue-500 font-semibold">
                  @{selectedUser.username}
                </p>
              </div>
            </div>

            <div className={`space-y-4 text-sm ${darkMode ? "text-gray-300" : "text-gray-600"} mb-6`}>
              <div className={`p-4 rounded-xl border ${darkMode ? "bg-gray-700/50 border-gray-600" : "bg-gray-50 border-gray-200"}`}>
                <h4 className="font-bold text-blue-500 mb-2">📞 Contact Information</h4>
                <p><strong>Email:</strong> {selectedUser.email}</p>
                <p><strong>Phone:</strong> {selectedUser.phone}</p>
                <p><strong>Website:</strong> {selectedUser.website}</p>
              </div>

              <div className={`p-4 rounded-xl border ${darkMode ? "bg-gray-700/50 border-gray-600" : "bg-gray-50 border-gray-200"}`}>
                <h4 className="font-bold text-blue-500 mb-2">🏢 Company Details</h4>
                <p><strong>Company:</strong> {selectedUser.company.name}</p>
                <p className="italic text-xs mt-1">"{selectedUser.company.catchPhrase}"</p>
              </div>

              <div className={`p-4 rounded-xl border ${darkMode ? "bg-gray-700/50 border-gray-600" : "bg-gray-50 border-gray-200"}`}>
                <h4 className="font-bold text-blue-500 mb-2">📍 Address</h4>
                <p>{selectedUser.address.suite}, {selectedUser.address.street}</p>
                <p>{selectedUser.address.city} - {selectedUser.address.zipcode}</p>
              </div>
            </div>

            <div className="text-right">
              <button
                onClick={() => setSelectedUser(null)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-lg transition duration-200 cursor-pointer shadow"
              >
                Close Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Users;