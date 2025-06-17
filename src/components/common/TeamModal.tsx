"use client";
import React, { useState } from "react";
import { Modal } from "../ui/modal";
import { useModal } from "@/hooks/useModal";
import { useTeamsMutation } from "@/api/actions/teams";
import { useFormik } from "formik";
import Toast from "./Toast";
import { TeamsValidation } from "@/utils/validationSchema";
import useAuth from "@/auth/useAuth";

interface ComponentCardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  desc?: string;
}

const TeamModal: React.FC<ComponentCardProps> = ({
  title,
  children,
  className = "",
  desc = "",
}) => {
  const { isOpen, openModal, closeModal } = useModal();
  const [showInput, setShowInput] = useState(false);
  const { mutateAsync } = useTeamsMutation();
  const { user } = useAuth();
  const {
    handleSubmit,
    values,
    handleChange,
    handleBlur,
    errors,
    touched,
  } = useFormik({
    initialValues: {
      name: "",
      role: "",
    },
    validationSchema: TeamsValidation,
      onSubmit: async (values) => {
      
        try {
          const response = await mutateAsync({values,user: user.id});
        if (response?.status === 201) {
          Toast({
            type: "success",
            message: "Team member added successfully!",
          });
          closeModal();
        }
      } catch (error) {
        Toast({
          type: error,
          message: "No user found with this email",
        });
      }
    },
  });

  const handleAddRoleClick = () => {
    setShowInput(true);
  };

  const roleOptions = {
    Danger: "danger",
    Success: "success",
    Primary: "primary",
    Warning: "warning",
  };

  return (
    <div
      className={`rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] ${className}`}
    >
      {/* Card Header */}
      <div className="px-6 py-5">
        <h3 className="text-base font-medium text-gray-800 dark:text-white/90">
          {title}
        </h3>
        <button
          onClick={openModal}
          className="ml-1.5 mt-2 items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200"
        >
          Add New Member
        </button>

        <Modal
          isOpen={isOpen}
          onClose={closeModal}
          className="max-w-[700px] p-6 lg:p-10"
        >
          <form onSubmit={handleSubmit} className="flex flex-col px-2 overflow-y-auto custom-scrollbar">
            <h5 className="mb-2 font-semibold text-gray-800 modal-title text-theme-xl dark:text-white/90 lg:text-2xl">
              Add Team Member
            </h5>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Plan your next big moment: schedule or edit an event to stay on track
            </p>

            {/* Member Name */}
            <div className="mt-8">
              <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                Enter member name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm dark:bg-dark-900 text-gray-800 dark:text-white/90 shadow-theme-xs placeholder:text-gray-400 dark:placeholder:text-white/30 focus:border-brand-300 dark:border-gray-700 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10"
              />
              {touched.name && errors.name && (
                <p className="text-sm text-red-500 mt-1">{errors.name}</p>
              )}
            </div>

            {/* Choose Role */}
            <div className="mt-6">
              <label className="block mb-4 text-sm font-medium text-gray-700 dark:text-gray-400">
                Choose Role
              </label>
              <div className="flex flex-wrap items-center gap-4 sm:gap-5">
                {Object.entries(roleOptions).map(([key]) => (
                  <label
                    key={key}
                    htmlFor={`role-${key}`}
                    className="flex items-center text-sm text-gray-700 dark:text-gray-400"
                  >
                    <input
                      type="radio"
                      id={`role-${key}`}
                      name="role"
                      value={key}
                      checked={values.role === key}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    <span className="flex items-center mr-2 border border-gray-300 rounded-full w-5 h-5 justify-center dark:border-gray-700">
                      {values.role === key && (
                        <span className="h-2 w-2 rounded-full bg-black dark:bg-white" />
                      )}
                    </span>
                    {key}
                  </label>
                ))}
              </div>

              <button
                type="button"
                onClick={handleAddRoleClick}
                className="bg-blue-500 text-white px-4 mt-4 py-2 rounded"
              >
                Add Custom Role
              </button>

              {showInput && (
                <input
                  id="role"
                  name="role"
                  type="text"
                  placeholder="Custom role"
                  value={values.role}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className="mt-3 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm dark:bg-dark-900 text-gray-800 dark:text-white/90 shadow-theme-xs placeholder:text-gray-400 dark:placeholder:text-white/30 focus:border-brand-300 dark:border-gray-700 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10"
                />
              )}
              {touched.role && errors.role && (
                <p className="text-sm text-red-500 mt-1">{errors.role}</p>
              )}
            </div>

            {/* Footer Buttons */}
            <div className="flex items-center gap-3 mt-6 modal-footer sm:justify-end">
              <button
                onClick={closeModal}
                type="button"
                className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03]"
              >
                Close
              </button>
              <button
                type="submit"
                className="btn btn-success btn-update-event rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-600"
              >
                Save
              </button>
            </div>
          </form>
        </Modal>

        {desc && (
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{desc}</p>
        )}
      </div>

      {/* Card Body */}
      <div className="p-4 border-t border-gray-100 dark:border-gray-800 sm:p-6">
        <div className="space-y-6">{children}</div>
      </div>
    </div>
  );
};

export default TeamModal;
