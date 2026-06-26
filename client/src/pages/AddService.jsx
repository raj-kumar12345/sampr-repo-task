import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import axios from "../api/axios";

const AddService = () => {
  const navigate = useNavigate();

  const [preview, setPreview] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const imagePreview = (e) => {
    const file = e.target.files[0];

    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();

      formData.append("title", data.title);
      formData.append("description", data.description);
      formData.append("category", data.category);
      formData.append("duration", data.duration);
      formData.append("price", data.price);
      formData.append("status", data.status);
      formData.append("image", data.image[0]);

      const res = await axios.post("/services", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert(res.data.message);

      reset();

      navigate("/admin");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to create service");
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-10 px-5">

      <div className="bg-white rounded-lg shadow-lg p-8">

        <h1 className="text-3xl font-bold mb-8">
          Add New Service
        </h1>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >
          {/* Title */}

          <div>
            <label className="font-semibold">
              Title
            </label>

            <input
              type="text"
              className="w-full border rounded p-3 mt-2"
              {...register("title", {
                required: "Title is required",
              })}
            />

            <p className="text-red-500">
              {errors.title?.message}
            </p>
          </div>

          {/* Description */}

          <div>
            <label className="font-semibold">
              Description
            </label>

            <textarea
              rows={5}
              className="w-full border rounded p-3 mt-2"
              {...register("description", {
                required: "Description is required",
              })}
            />

            <p className="text-red-500">
              {errors.description?.message}
            </p>
          </div>

          {/* Category */}

          <div>
            <label className="font-semibold">
              Category
            </label>

            <input
              type="text"
              className="w-full border rounded p-3 mt-2"
              {...register("category", {
                required: "Category is required",
              })}
            />

            <p className="text-red-500">
              {errors.category?.message}
            </p>
          </div>

          {/* Duration */}

          <div>
            <label className="font-semibold">
              Duration
            </label>

            <input
              type="text"
              placeholder="60 Minutes"
              className="w-full border rounded p-3 mt-2"
              {...register("duration", {
                required: "Duration is required",
              })}
            />

            <p className="text-red-500">
              {errors.duration?.message}
            </p>
          </div>

          {/* Price */}

          <div>
            <label className="font-semibold">
              Price
            </label>

            <input
              type="number"
              className="w-full border rounded p-3 mt-2"
              {...register("price", {
                required: "Price is required",
              })}
            />

            <p className="text-red-500">
              {errors.price?.message}
            </p>
          </div>

          {/* Status */}

          <div>
            <label className="font-semibold">
              Status
            </label>

            <select
              className="w-full border rounded p-3 mt-2"
              {...register("status", {
                required: "Status is required",
              })}
            >
              <option value="">Select</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

            <p className="text-red-500">
              {errors.status?.message}
            </p>
          </div>

          {/* Image */}

          <div>
            <label className="font-semibold">
              Image
            </label>

            <input
              type="file"
              accept="image/*"
              className="w-full mt-2"
              {...register("image", {
                required: "Image is required",
              })}
              onChange={imagePreview}
            />

            <p className="text-red-500">
              {errors.image?.message}
            </p>

            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="mt-5 w-56 rounded-lg shadow"
              />
            )}
          </div>

          <button
            disabled={isSubmitting}
            className="bg-blue-600 hover:bg-blue-700 text-white w-full py-3 rounded-lg"
          >
            {isSubmitting
              ? "Creating..."
              : "Create Service"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddService;