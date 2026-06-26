import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import axios from "../api/axios";

const UpdateService = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [preview, setPreview] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm();

  useEffect(() => {
    getService();
  }, []);

  const getService = async () => {
    try {
      const res = await axios.get(`/services/${id}`);

      const service = res.data.service;

      reset({
        title: service.title,
        description: service.description,
        category: service.category,
        duration: service.duration,
        price: service.price,
        status: service.status,
      });

      setPreview(service.image);
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  const previewImage = (e) => {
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

      if (data.image && data.image.length > 0) {
        formData.append("image", data.image[0]);
      }

      const res = await axios.put(
        `/services/update/${id}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert(res.data.message);

      navigate("/admin");
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-10 px-5">

      <div className="bg-white shadow-lg rounded-lg p-8">

        <h1 className="text-3xl font-bold mb-8">
          Update Service
        </h1>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >
          <input
            {...register("title")}
            placeholder="Title"
            className="w-full border p-3 rounded"
          />

          <textarea
            {...register("description")}
            placeholder="Description"
            rows={5}
            className="w-full border p-3 rounded"
          />

          <input
            {...register("category")}
            placeholder="Category"
            className="w-full border p-3 rounded"
          />

          <input
            {...register("duration")}
            placeholder="Duration"
            className="w-full border p-3 rounded"
          />

          <input
            type="number"
            {...register("price")}
            placeholder="Price"
            className="w-full border p-3 rounded"
          />

          <select
            {...register("status")}
            className="w-full border p-3 rounded"
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

          <input
            type="file"
            accept="image/*"
            {...register("image")}
            onChange={previewImage}
          />

          {preview && (
            <img
              src={preview}
              alt="Preview"
              className="w-60 rounded mt-3"
            />
          )}

          <button
            disabled={isSubmitting}
            className="bg-blue-600 text-white w-full py-3 rounded"
          >
            {isSubmitting ? "Updating..." : "Update Service"}
          </button>
        </form>

      </div>
    </div>
  );
};

export default UpdateService;