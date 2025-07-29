import { profilePasswords } from '@/utils/constant'
import React, { useState } from 'react'
import { MdOutlineRemoveRedEye, MdOutlineVisibilityOff } from 'react-icons/md'

const PasswordForm = ({ formik }) => {
    const [showPassword, setShowPassword] = useState({
        current: false,
        new: false,
        confirm: false,
    });

    const togglePasswordVisibility = (field: "current" | "new" | "confirm") => {
        setShowPassword((prev) => ({ ...prev, [field]: !prev[field] }));
    };

    return (
        <div className="space-y-6">
            {profilePasswords.map((field) => (
                <div key={field.name} className="relative">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        {field.label}
                    </label>
                    <input
                        type={showPassword[field.key] ? "text" : "password"}
                        name={field.name}
                        value={formik.values[field.name]}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        className={`w-full px-4 py-2 pr-10 border rounded-lg focus:outline-none focus:ring-2 text-gray-900 ${formik.touched[field.name] && formik.errors[field.name]
                            ? "border-red-500 focus:ring-red-300"
                            : "border-gray-300 focus:ring-blue-500"
                            }`}
                    />
                    <button
                        type="button"
                        onClick={() =>
                            togglePasswordVisibility(
                                field.key as "current" | "new" | "confirm"
                            )
                        }
                        className="absolute right-3 top-[34px] text-gray-500 hover:text-gray-700"
                    >
                        {showPassword[field.key] ? (
                            <MdOutlineVisibilityOff size={20} />
                        ) : (
                            <MdOutlineRemoveRedEye size={20} />
                        )}
                    </button>
                    {formik.touched[field.name] && formik.errors[field.name] && (
                        <p className="text-red-500 text-xs mt-1">
                            {formik.errors[field.name]}
                        </p>
                    )}
                </div>
            ))}
        </div>)
}

export default PasswordForm