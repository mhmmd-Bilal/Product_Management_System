import React from "react";
import { useNavigate } from "react-router-dom";

function RegisterPage() {
    
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row">
      {/* LEFT SIDE */}
      <div className="w-full md:w-1/2 bg-[#0c4a6e] text-white flex flex-col justify-center items-center px-6 md:px-10 py-10 relative">
        {/* Shapes */}
        <div className="hidden md:block absolute top-10 left-10 w-24 h-24 bg-white/10 rotate-45"></div>
        <div className="hidden md:block absolute bottom-10 left-0 w-40 h-40 bg-white/10 rounded-full"></div>
        <div className="hidden md:block absolute right-10 top-1/2 w-0 h-0 border-l-[60px] border-l-white/10 border-y-[40px] border-y-transparent"></div>

        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Welcome Back!
        </h2>

        <p className="text-center text-sm md:text-base mb-8 text-gray-200">
          To keep connected with us please <br />
          login with your personal info
        </p>

        <button
          className="border border-white px-8 py-2 rounded-full hover:bg-white hover:text-[#0c4a6e] transition"
          onClick={() => navigate("/")}
        >
          SIGN IN
        </button>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-full md:w-1/2 flex flex-col justify-center px-6 md:px-16 py-10 bg-gray-100">
        <h2 className="text-3xl md:text-4xl font-bold text-orange-500 mb-8 text-center md:text-left">
          Create Account
        </h2>

        {/* Name */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Name"
            className="w-full px-4 py-3 rounded bg-gray-200 outline-none"
          />
        </div>

        {/* Email */}
        <div className="mb-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-3 rounded bg-gray-200 outline-none"
          />
        </div>

        {/* Password */}
        <div className="mb-6">
          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-3 rounded bg-gray-200 outline-none"
          />
        </div>

        {/* Button */}
        <button className="bg-orange-500 text-white py-3 rounded-full font-semibold hover:bg-orange-600 transition">
          SIGN UP
        </button>
      </div>
    </div>
  );
}

export default RegisterPage;
