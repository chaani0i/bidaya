import { profileFields } from '@/utils/constant'
import React from 'react'

const ProfileForm = ({ formik , isEditing}) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {profileFields.map((field) => (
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
                                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 text-gray-900 ${formik.touched[field] && formik.errors[field]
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
        </div>)
}

export default ProfileForm