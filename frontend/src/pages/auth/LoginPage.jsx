import React from "react";
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row">
      {/* LEFT SIDE */}
      <div className="w-full md:w-1/2 flex flex-col justify-center px-6 md:px-16 py-10 bg-white">
        <h2 className="text-3xl md:text-4xl font-bold text-orange-500 mb-8">
          Sign In to <br /> Your Account
        </h2>

        {/* Email */}
        <div className="mb-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-3 rounded bg-gray-100 outline-none"
          />
        </div>

        {/* Password */}
        <div className="mb-2">
          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-3 rounded bg-gray-100 outline-none"
          />
        </div>

        <p className="text-sm text-gray-500 mb-6 cursor-pointer">
          forgot password?
        </p>

        {/* Button */}
        <button className="bg-orange-500 text-white py-3 rounded-full font-semibold hover:bg-orange-600 transition">
          SIGN IN
        </button>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-full md:w-1/2 bg-[#0c4a6e] text-white flex flex-col justify-center items-center px-6 md:px-10 py-10 relative">
        {/* Background shapes */}
        <div className="hidden md:block absolute top-10 right-10 w-32 h-32 bg-white/10 rotate-45"></div>
        <div className="hidden md:block absolute bottom-10 left-10 w-20 h-20 bg-white/10 rounded-full"></div>

        <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center">
          Hello Friend!
        </h2>

        <p className="text-center text-sm md:text-base mb-8 text-gray-200">
          Enter your personal details and <br />
          start your journey with us
        </p>

        <button
          className="border border-white px-8 py-2 rounded-full hover:bg-white hover:text-[#0c4a6e] transition"
          onClick={() => navigate("/register")}
        >
          SIGN UP
        </button>
      </div>
    </div>
  );
}

export default LoginPage;
