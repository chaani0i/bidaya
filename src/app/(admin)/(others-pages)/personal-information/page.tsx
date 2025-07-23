"use client";
import { useState } from "react";
import { useFormik } from "formik";
import { usePersonalInformation, useProfileData } from "@/api/actions/profile";
import Toast from "@/components/common/Toast";
import { profileValidation } from "@/utils/validationSchema";

type ProfileFormValues = {
  firstName: string;
  lastName: string;
  companyName: string;
  address: string;
  phoneNumber: string;
  email: string;
  avatar: string;
};

export default function PersonalInformationPage() {
  const { data } = useProfileData();
  const [isEditing, setIsEditing] = useState(false);
  const { mutateAsync, isPending } = usePersonalInformation();

  const formik = useFormik<ProfileFormValues>({
    enableReinitialize: true,
    initialValues: {
      firstName: data?.data?.data?.attributes?.firstName || "",
      lastName: data?.data?.data?.attributes?.lastName || "",
      companyName: data?.data?.data?.attributes?.companyName || "",
      address: data?.data?.data?.attributes?.address || "",
      phoneNumber: data?.data?.data?.attributes?.phoneNumber || "",
      email: data?.data?.data?.attributes?.email || "",
      avatar: data?.data?.data?.attributes?.avatar || "/avatar-placeholder.png",
    },
    validationSchema: profileValidation,
    onSubmit: async (values) => {
      const formData = new FormData();
      formData.append("firstName", values.firstName);
      formData.append("lastName", values.lastName);
      formData.append("companyName", values.companyName);
      formData.append("email", values.email);
      formData.append("address", values.address);
      formData.append("phoneNumber", values.phoneNumber);

      await mutateAsync(formData)
        .then((response) => {
          if (response?.status === 200) {
            Toast({
              type: "success",
              message: "Profile updated successfully!",
            });
            setIsEditing(false);
          }
        })
        .catch((error) => {
          Toast({
            type: "error",
            message:
              error?.response?.data?.message ||
              error?.response?.data?.error?.[0]?.title,
          });
        });
    },
  });

  const handleCancelEdit = () => {
  formik.resetForm(); // Reset to initialValues
  setIsEditing(false); // Exit editing mode
};

  const fields: (keyof ProfileFormValues)[] = [
    "firstName",
    "lastName",
    "companyName",
    "address",
    "phoneNumber",
    "email",
  ];

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="bg-white rounded-2xl shadow-md p-8">
        <div className="mb-8 border-b pb-4">
          <h1 className="text-2xl font-semibold text-gray-900">Profile Information</h1>
          <p className="text-gray-500 text-sm mt-1">
            Update your personal and company details below.
          </p>
        </div>

        <form onSubmit={formik.handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {fields.map((field) => (
              <div key={field}>
                <label className="block text-sm font-medium text-gray-700 mb-1 capitalize">
                  {field}
                </label>
                {isEditing ? (
                  <>
                    <input
                      type="text"
                      name={field}
                      value={formik.values[field]}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 text-gray-900 ${
                        formik.touched[field] && formik.errors[field]
                          ? "border-red-500 focus:ring-red-300"
                          : "border-gray-300 focus:ring-blue-500"
                      }`}
                    />
                    {formik.touched[field] && formik.errors[field] && (
                      <p className="text-red-500 text-xs mt-1">
                        {formik.errors[field]}
                      </p>
                    )}
                  </>
                ) : (
                  <div className="px-4 py-2 bg-gray-50 rounded-lg border border-gray-200 text-gray-800">
                    {formik.values[field] || "—"}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-4 pt-4">
            {isEditing ? (
              <>
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="px-5 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isPending}
                  className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {isPending ? "Saving..." : "Save Changes"}
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
              >
                Edit Profile
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
