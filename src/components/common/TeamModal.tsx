"use client";
import React from "react";
import { Modal } from "../ui/modal";
import { useFormik, FormikErrors, FormikTouched } from "formik";
import useAuth from "@/auth/useAuth";
import { FiTrash2 } from "react-icons/fi";
import { useTeamsMutation } from "@/api/actions/teams";
import Toast from "./Toast";
import { TeamModalValidation } from "@/utils/validationSchema";
import Button from "../ui/button/Button";

interface Member {
  name: string;
  email: string;
  role: string;
}

interface Team {
  name: string;
  members: Member[];
}

interface ComponentCardProps {
  isOpen: boolean;
  closeModal: () => void;
}

const TeamModal: React.FC<ComponentCardProps> = ({ isOpen, closeModal }) => {
  const { mutateAsync, isPending } = useTeamsMutation();
  const { user } = useAuth();

  const formik = useFormik<Team>({
    initialValues: {
      name: "",
      members: [
        {
          name: "",
          email: "",
          role: "Member",
        },
      ],
    },
    validationSchema: TeamModalValidation,
    onSubmit: async (values) => {
      const payload = {
        ...values,
        userId: user.id,
      };
      await mutateAsync(payload)
        .then((response) => {
          if (response?.status === 201) {
            Toast({
              type: "success",
              message: "New Team added successfully!",
            });
            formik.resetForm();
            closeModal();
          }
        })
        .catch((error) => {
          Toast({
            type: "error",
            message: error?.response?.data?.error?.[0]?.message,
          });
        });
    },
  });

  const handleAddMember = () => {
    formik.setFieldValue("members", [
      ...formik.values.members,
      { name: "", email: "", role: "Member" },
    ]);
  };

  const handleRemoveMember = (index: number) => {
    const updated = formik.values.members.filter((_, i) => i !== index);
    formik.setFieldValue("members", updated);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
    index?: number
  ) => {
    const { name, value } = e.target;

    if (index !== undefined) {
      const updatedMembers = [...formik.values.members];
      updatedMembers[index][name] = value;
      formik.setFieldValue("members", updatedMembers);
    }

    if (index === undefined && name === "name") {
      formik.setFieldValue("name", value);
    }
  };

  const roleOptions = {
    Danger: "danger",
    Success: "success",
    Primary: "primary",
    Warning: "warning",
  };

  const getMemberTouched = (index: number) =>
    (formik.touched.members?.[index] as FormikTouched<Member> | undefined) || {};
  const getMemberError = (index: number) =>
    (formik.errors.members?.[index] as FormikErrors<Member> | undefined) || {};

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      className="w-full max-w-3xl mx-auto my-10 bg-white rounded-xl shadow-2xl p-6 lg:p-10 max-h-[550px] overflow-y-auto"
    >
      <h2 className="text-3xl font-bold mb-8 text-gray-800 text-center">Create Team</h2>

      <form onSubmit={formik.handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-semibold mb-2 text-gray-700">Team Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter team name"
            value={formik.values.name}
            onChange={handleChange}
            onBlur={formik.handleBlur}
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {formik.touched.name && formik.errors.name && (
            <p className="text-red-500 text-sm mt-1">{formik.errors.name}</p>
          )}
        </div>

        <div className="space-y-6">
          <label className="block text-sm font-semibold mb-2 text-gray-700">Team Members</label>
          {formik.values.members.map((member, index) => {
            const touched = getMemberTouched(index);
            const errors = getMemberError(index);

            return (
              <div
                key={index}
                className="relative grid grid-cols-1 md:grid-cols-3 gap-4 p-4 border border-gray-200 rounded-lg bg-gray-50"
              >
                <div>
                  <label className="block text-sm font-medium mb-1 text-gray-700">Name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter name"
                    value={member.name}
                    onChange={(e) => handleChange(e, index)}
                    onBlur={formik.handleBlur}
                    className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  {touched.name && errors.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1 text-gray-700">Email</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter email"
                    value={member.email}
                    onChange={(e) => handleChange(e, index)}
                    onBlur={formik.handleBlur}
                    className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  {touched.email && errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1 text-gray-700">Role</label>
                  <select
                    name="role"
                    value={member.role}
                    onChange={(e) => handleChange(e, index)}
                    onBlur={formik.handleBlur}
                    className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {Object.entries(roleOptions).map(([label, value]) => (
                      <option key={value} value={label}>
                        {label}
                      </option>
                    ))}
                  </select>
                  {touched.role && errors.role && (
                    <p className="text-red-500 text-sm mt-1">{errors.role}</p>
                  )}
                </div>

                {formik.values.members.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveMember(index)}
                    className="absolute top-2 right-2 text-red-600 hover:text-red-800"
                    title="Remove Member"
                  >
                    <FiTrash2 size={20} />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-4 border-t border-gray-200 mt-6">
          <button
            type="button"
            onClick={handleAddMember}
            className="w-full md:w-auto px-5 py-2.5 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700"
          >
            + Add Member
          </button>

          <Button
            disabled={isPending}
            type="submit"
            className="w-full md:w-auto px-6 py-2.5 bg-green-600 text-white font-semibold rounded-md hover:bg-green-700"
          >
            Submit Team
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default TeamModal;
