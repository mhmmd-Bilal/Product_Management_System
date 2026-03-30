import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useRegisterMutation } from "../../redux/authApiSlice";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

function RegisterPage() {
  const { userInfo } = useSelector((state) => state.auth);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [register, { isLoading }] = useRegisterMutation();

  const navigate = useNavigate();

  const registerHandler = async (e) => {
    e.preventDefault();
    try {
      await register({ name, email, password }).unwrap();
      toast.success('Register Success')
      navigate("/");
    } catch (error) {
      toast.error(error?.data?.message || error?.message)
    }
  };

  useEffect(() => {
    if (userInfo) {
      navigate("/dashboard");
    }
  }, []);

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
          className="border border-white px-8 py-2 rounded-full hover:bg-white hover:text-[#0c4a6e] transition cursor-pointer"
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

        <form onSubmit={registerHandler}>
          {/* Name */}
          <div className="mb-4">
            <input
              type="text"
              placeholder="Name"
              className="w-full px-4 py-3 rounded bg-gray-200 outline-none"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          {/* Email */}
          <div className="mb-4">
            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-3 rounded bg-gray-200 outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Password */}
          <div className="mb-6">
            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-3 rounded bg-gray-200 outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* Button */}
          <button
            className="w-full bg-orange-500 text-white py-3 rounded-full font-semibold hover:bg-orange-600 transition cursor-pointer"
            type="submit"
          >
            {isLoading ? "Creating Account..." : "SIGN UP"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default RegisterPage;
