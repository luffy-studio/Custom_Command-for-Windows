import React, { useState, useEffect } from "react";
import axios from "axios";

const LoginSignupForm = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Test backend connection when component mounts
  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_BACKEND_URL}/users`)
      .then((res) => setMessage(res.data.message))
      .catch((err) => setError(err.message));
  }, []);

  // Signup Function
  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    const firstName = e.target.firstname.value;
    const lastName = e.target.lastname.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/users/signup`,
        {
          firstName,
          lastName,
          email,
          password,
        },
        { withCredentials: true } // allows cookies/JWT if used
      );

      setMessage(res.data.message || "Signup successful!");
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  };

  // Login Function
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/users/signin`,
        { email, password },
        { withCredentials: true }
      );
      setMessage(res.data.message || "Login successful!");
    } catch (err) {
      setError( "invalid email or password" || err.message);
      
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 gap-8 p-6">
      <h1 className="text-2xl font-bold">
        {isLogin ? "Login" : "Signup"} Form
      </h1>

      {/* Toggle Buttons */}
      <div className="flex gap-4">
        <button
          onClick={() => setIsLogin(false)}
          className={`px-4 py-2 rounded-md ${
            !isLogin ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
        >
          Sign Up
        </button>
        <button
          onClick={() => setIsLogin(true)}
          className={`px-4 py-2 rounded-md ${
            isLogin ? "bg-green-500 text-white" : "bg-gray-200"
          }`}
        >
          Log In
        </button>
      </div>

      {/* Signup Form */}
      {!isLogin && (
        <form
          onSubmit={handleSignup}
          className="bg-white p-6 rounded-lg shadow-md flex flex-col gap-4 w-80"
        >
          <input name="firstname" type="text" placeholder="First name" required />
          <input name="lastname" type="text" placeholder="Last name" required />
          <input name="email" type="email" placeholder="Email" required />
          <input name="password" type="password" placeholder="Password" required />
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-500 text-white py-2 rounded-md"
          >
            {loading ? "Signing up..." : "Sign Up"}
          </button>
        </form>
      )}

      {/* Login Form */}
      {isLogin && (
        <form
          onSubmit={handleLogin}
          className="bg-white p-6 rounded-lg shadow-md flex flex-col gap-4 w-80"
        >
          <input name="email" type="email" placeholder="Email" required />
          <input name="password" type="password" placeholder="Password" required />
          <button
            type="submit"
            disabled={loading}
            className="bg-green-500 text-white py-2 rounded-md"
          >
            {loading ? "Logging in..." : "Log In"}
          </button>
        </form>
      )}

      {/* Messages */}
      
      {message && <p className="text-green-600 font-medium">{message}</p>}
      {error && <p className="text-red-600 font-medium">{error}</p>}
    </div>
  );
};

export default LoginSignupForm;
