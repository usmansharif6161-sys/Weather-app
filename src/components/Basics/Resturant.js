import React from "react";
import { useForm } from "react-hook-form";

export default function Resturant() {
  // React Hook Form setup
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      role_name: "",
      description: "",
      practice_reg_no: "",
    },
  });

  // Just log or reset form (no DB or Redux)
  const onSubmit = (data) => {
    console.log("Form submitted:", data);
    reset();
  };

  return (
    <div className="p-6 bg-white shadow rounded-lg max-w-md mx-auto">
      <h2 className="text-lg font-bold mb-4 text-gray-800">Add New Role</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Role Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Role Name
          </label>
          <input
            {...register("role_name", { required: "Role name is required" })}
            placeholder="Enter role name"
            className="form-input w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.role_name && (
            <p className="text-red-600 text-xs mt-1">
              {errors.role_name.message}
            </p>
          )}
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            {...register("description", {
              required: "Description is required",
            })}
            placeholder="Enter description"
            className="form-input w-full border border-gray-300 rounded-lg px-3 py-2 min-h-[80px] focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.description && (
            <p className="text-red-600 text-xs mt-1">
              {errors.description.message}
            </p>
          )}
        </div>

        {/* Practice Registration No */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Practice Reg. No
          </label>
          <input
            {...register("practice_reg_no", {
              required: "Practice registration number is required",
            })}
            placeholder="Enter practice registration number"
            className="form-input w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.practice_reg_no && (
            <p className="text-red-600 text-xs mt-1">
              {errors.practice_reg_no.message}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white text-[16px] font-semibold py-2.5 rounded-lg hover:bg-blue-700 transition"
        >
          Create Role
        </button>
      </form>
    </div>
  );
}
