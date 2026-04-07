import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [query, setQuery] = useState("");
  const [showLogin, setShowLogin] = useState(false);
  const [user, setUser] = useState(null);
  const [nameInput, setNameInput] = useState("");
  const navigate = useNavigate();

  // Load user from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(storedUser);
  }, []);

  // Search functionality
  const handleSearch = (e) => {
    if (e.key === "Enter") {
      navigate(`/search?q=${query}`);
    }
  };

  // Login
  const handleLogin = () => {
    if (!nameInput.trim()) return;

    localStorage.setItem("user", nameInput);
    setUser(nameInput);
    setShowLogin(false);
    setNameInput("");
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <>
      <div className="flex justify-between items-center p-4 shadow-md bg-white">
        
        {/* Logo */}
        <h1
          className="text-xl font-bold cursor-pointer text-green-600"
          onClick={() => navigate("/")}
        >
          Trip Advisory
        </h1>

        {/* Search */}
        <input
          type="text"
          placeholder="Search destinations..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleSearch}
          className="border px-3 py-2 rounded-lg w-1/3 outline-none"
        />

        {/* Login / User */}
        {user ? (
          <div className="flex items-center gap-3">
            <span className="font-medium">Hi, {user}</span>
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
            >
              Logout
            </button>
          </div>
        ) : (
          <button
            onClick={() => setShowLogin(true)}
            className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
          >
            Login
          </button>
        )}
      </div>

      {/* Login Modal */}
      {showLogin && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-xl w-80">
            <h2 className="text-xl font-bold mb-4">Login</h2>

            <input
              type="text"
              placeholder="Enter your name"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              className="border w-full mb-3 p-2 rounded"
            />

            <button
              onClick={handleLogin}
              className="bg-black text-white w-full py-2 rounded"
            >
              Login
            </button>

            <button
              onClick={() => setShowLogin(false)}
              className="mt-3 text-red-500 w-full"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;