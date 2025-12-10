import React, { useState } from "react";

function Login({ onLogin, switchToRegister }) {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.email === "user@test.com" && formData.password === "123456") {
      onLogin({ name: "Test User", email: formData.email });
    } else setError("Invalid email or password");
  };

  return (
    <div className="bg-white shadow-2xl rounded-3xl p-10 max-w-md w-full mx-auto">
      <h2 className="text-3xl font-bold text-indigo-600 mb-6 text-center">Login</h2>
      {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-5">
        <input
          type="email" name="email" placeholder="Email"
          value={formData.email} onChange={handleChange}
          className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none"
          required
        />
        <input
          type="password" name="password" placeholder="Password"
          value={formData.password} onChange={handleChange}
          className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:outline-none"
          required
        />
        <button type="submit" className="w-full bg-indigo-600 text-white py-4 rounded-xl hover:bg-indigo-700 shadow-lg">
          Login
        </button>
      </form>
      <p className="mt-5 text-center text-gray-600">
        New user?{" "}
        <span onClick={switchToRegister} className="text-teal-500 hover:underline cursor-pointer font-medium">
          Register
        </span>
      </p>
    </div>
  );
}

export default Login;
