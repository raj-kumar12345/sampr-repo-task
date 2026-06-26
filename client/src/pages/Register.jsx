import React from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import axios from "../api/axios";

const Register = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      // Automatically set role as user
      const userData = {
        ...data,
        role: "user",
      };

      const res = await axios.post("/auth/register", userData);

      alert(res.data.message);

      reset();

      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.message || "Registration Failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center px-5">
      <div className="bg-white w-full max-w-lg rounded-lg shadow-lg p-8">

        <h2 className="text-3xl font-bold text-center mb-6">
          Create Account
        </h2>

        <form onSubmit={handleSubmit(onSubmit)}>

          {/* Name */}
          <div className="mb-4">
            <label className="font-medium">Name</label>

            <input
              type="text"
              placeholder="Enter Name"
              className="w-full border rounded-md p-2 mt-2"
              {...register("name", {
                required: "Name is required",
              })}
            />

            <p className="text-red-500 text-sm mt-1">
              {errors.name?.message}
            </p>
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="font-medium">Email</label>

            <input
              type="email"
              placeholder="Enter Email"
              className="w-full border rounded-md p-2 mt-2"
              {...register("email", {
                required: "Email is required",
              })}
            />

            <p className="text-red-500 text-sm mt-1">
              {errors.email?.message}
            </p>
          </div>

          {/* Phone */}
          <div className="mb-4">
            <label className="font-medium">Phone</label>

            <input
              type="text"
              placeholder="Enter Phone"
              className="w-full border rounded-md p-2 mt-2"
              {...register("phone")}
            />
          </div>

          {/* Password */}
          <div className="mb-6">
            <label className="font-medium">Password</label>

            <input
              type="password"
              placeholder="Enter Password"
              className="w-full border rounded-md p-2 mt-2"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Minimum 6 characters",
                },
              })}
            />

            <p className="text-red-500 text-sm mt-1">
              {errors.password?.message}
            </p>
          </div>

          <button
            disabled={isSubmitting}
            className="bg-blue-600 hover:bg-blue-700 text-white w-full py-3 rounded-md font-semibold disabled:bg-blue-400"
          >
            {isSubmitting ? "Registering..." : "Register"}
          </button>

          <p className="text-center mt-5">
            Already have an account?
            <Link
              to="/login"
              className="text-blue-600 ml-2 font-semibold hover:underline"
            >
              Login
            </Link>
          </p>

        </form>
      </div>
    </div>
  );
};

export default Register;