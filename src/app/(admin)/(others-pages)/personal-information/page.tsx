"use client";
import { useState } from "react";
import { useFormik } from "formik";
import { usePersonalInformation, useProfileData } from "@/api/actions/profile";
import Toast from "@/components/common/Toast";
import {
  changePasswordValidation,
  profileValidation,
} from "@/utils/validationSchema";

import ProfileForm from "@/components/personal-information/ProfileForm";
import Button from "@/components/ui/button/Button";
import PasswordForm from "@/components/personal-information/PasswordForm";

export default function PersonalInformationPage() {
  const { data } = useProfileData();
  const [activeTab, setActiveTab] = useState<"profile" | "password">("profile");
  const [isEditing, setIsEditing] = useState(false);
  const { mutateAsync, isPending } = usePersonalInformation();


  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      firstName: data?.data?.data?.attributes?.firstName || "",
      lastName: data?.data?.data?.attributes?.lastName || "",
      companyName: data?.data?.data?.attributes?.companyName || "",
      address: data?.data?.data?.attributes?.address || "",
      phoneNumber: data?.data?.data?.attributes?.phoneNumber || "",
      email: data?.data?.data?.attributes?.email || "",
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
    validationSchema: activeTab === "profile" ? profileValidation : changePasswordValidation,
    onSubmit: async (values, { resetForm }) => {
      const formData = new FormData();

      if (activeTab === "profile") {
        formData.append("firstName", values.firstName);
        formData.append("lastName", values.lastName);
        formData.append("companyName", values.companyName);
        formData.append("address", values.address);
        formData.append("phoneNumber", values.phoneNumber);
        formData.append("email", values.email);
      } else {
        formData.append("currentPassword", values.currentPassword);
        formData.append("password", values.confirmPassword);
      }

      await mutateAsync(formData)
        .then((response) => {
          if (response?.status === 200) {
            Toast({
              type: "success",
              message:
                activeTab === "profile"
                  ? "Profile updated successfully!"
                  : "Password changed successfully!",
            });
            if (activeTab === "password") resetForm();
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
    }

  });
  const handleCancelEdit = () => {
    formik.resetForm();
    setIsEditing(false);
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="bg-white rounded-2xl shadow-md p-8">
        <div className="flex border-b mb-6">
          <button
            type="button"
            className={`px-4 py-2 ${activeTab === "profile"
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-gray-500"
              }`}
            onClick={() => setActiveTab("profile")}
          >
            Profile
          </button>
          <button
            type="button"
            className={`px-4 py-2 ${activeTab === "password"
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-gray-500"
              }`}
            onClick={() => setActiveTab("password")}
          >
            Change Password
          </button>
        </div>

        <form onSubmit={formik.handleSubmit} className="space-y-8">
          {activeTab === "profile" ? (
            <ProfileForm formik={formik} isEditing={isEditing} />
          ) : (
            <PasswordForm formik={formik} />
          )}

          <div className="flex justify-end gap-4 pt-4">
            {activeTab === "profile" && isEditing ? (
              <>
                <Button
                  type="button"
                  onClick={handleCancelEdit}
                  className="px-5 py-2 rounded-lg border border-gray-300 text-gray-700 "
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isPending}
                  className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {isPending ? "Saving..." : "Save Changes"}
                </Button>
              </>
            ) : activeTab === "profile" ? (
              <Button
                type="button"
                onClick={() => setIsEditing(true)}
                className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
              >
                Edit Profile
              </Button>
            ) : (
              <Button
                type="submit"
                disabled={isPending}
                className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
              >
                Change Password
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
