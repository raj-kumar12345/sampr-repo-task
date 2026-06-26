import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import axios from "../api/axios";
import { loginSuccess } from "../redux/authSlice";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const res = await axios.post("/auth/login", data);

      dispatch(loginSuccess(res.data.user));

      alert(res.data.message);

      if (res.data.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/services");
      }
    } catch (error) {
      alert(
        error.response?.data?.message || "Something went wrong"
      );
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md"
      >
        <h2 className="text-3xl font-bold text-center mb-6">
          Login
        </h2>

        {/* Email */}
        <div className="mb-4">
          <label>Email</label>

          <input
            type="email"
            placeholder="Enter email"
            className="w-full border rounded p-2 mt-1"
            {...register("email", {
              required: "Email is required",
            })}
          />

          <p className="text-red-500 text-sm">
            {errors.email?.message}
          </p>
        </div>

        {/* Password */}

        <div className="mb-4">
          <label>Password</label>

          <input
            type="password"
            placeholder="Enter password"
            className="w-full border rounded p-2 mt-1"
            {...register("password", {
              required: "Password is required",
            })}
          />

          <p className="text-red-500 text-sm">
            {errors.password?.message}
          </p>
        </div>

        <button
          disabled={isSubmitting}
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          {isSubmitting ? "Logging..." : "Login"}
        </button>

        <p className="mt-5 text-center">
          Don't have an account?
          <Link
            to="/register"
            className="text-blue-600 ml-2"
          >
            Register
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;