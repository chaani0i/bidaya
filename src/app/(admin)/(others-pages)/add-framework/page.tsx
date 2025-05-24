"use client";
import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useAddFrameWork } from "@/api/actions/auth";
import Toast from "@/components/common/Toast";

interface Option {
  text: string;
  weightage: number;
  type: "Safe" | "Risk" | "";
}

interface Question {
  question: string;
  options: Option[];
}

interface FormValues {
  name: string;
  questionnaires: Question[]  
}

const validationSchema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  questionnaires: Yup.array().of(
    Yup.object().shape({
      question: Yup.string().required("Question is required"),
      options: Yup.array().of(
        Yup.object().shape({
          text: Yup.string().required("Option text is required"),
          weightage: Yup.number()
            .required("Weightage is required")
            .min(0, "Weightage must be at least 0")
            .max(100, "Weightage cannot exceed 100"),
          type: Yup.string().oneOf(["Safe", "Risk"], "Please select Safe or Risk"),
        })
      ),
    })
  ),
});

const initialOption: Option = {
  text: "",
  weightage: 0,
  type: "",
};

const initialQuestion: Question = {
  question: "",
  options: Array(4)
    .fill(null)
    .map(() => ({ ...initialOption })),
};

const initialValues: FormValues = {
  name: "",
  questionnaires: [initialQuestion],
};

export default function QuestionnaireForm() {
  const { mutateAsync } = useAddFrameWork();


  const formik = useFormik<FormValues>({
    initialValues,
    validationSchema,
     onSubmit: async (values) => {
      await mutateAsync(values)
        .then((response) => {
          if (response?.status === 200) {
            Toast({
              type: "success",
              message: "Framework is created successfully!",
            });
          }
        })
        .catch(() => {
          Toast({
            type: "error",
            message:"No user found with this email",
          });
        });
    },
  });

  const addQuestion = () => {
    const newQuestion: Question = {
      question: "",
      options: Array(4).fill(null).map(() => ({ ...initialOption })),
    };
    formik.setFieldValue("questionnaires", [
      ...formik.values.questionnaires,
      newQuestion,
    ]);
  };

  const removeQuestion = (index: number) => {
    const updated = [...formik.values.questionnaires];
    updated.splice(index, 1);
    formik.setFieldValue("questionnaires", updated);
  };

const handleOptionTypeChange = (
  qIndex: number,
  oIndex: number,
  type: "Safe" | "Risk"
) => {
  const updated = [...formik.values.questionnaires];
  const currentType = updated[qIndex].options[oIndex].type;
  updated[qIndex].options[oIndex].type = currentType === type ? "" : type;
  formik.setFieldValue("questionnaires", updated);
};

  return (
    <div className="p-6 bg-white rounded-lg shadow dark:bg-gray-800">
      <h2 className="mb-6 text-xl font-semibold text-gray-900 dark:text-white">
        Add Framework
      </h2>

      <form onSubmit={formik.handleSubmit} className="space-y-6">
        <div>
          <label
            htmlFor="name"
            className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
          >
            Framework Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.name}
            className="w-full p-2.5 border border-gray-300 rounded-lg bg-gray-50 dark:bg-gray-700 dark:text-white"
          />
          {formik.touched.name && formik.errors.name && (
            <p className="mt-1 text-sm text-red-600">{formik.errors.name}</p>
          )}
        </div>

        {formik.values.questionnaires.map((question, qIndex) => (
          <div
            key={qIndex}
            className="p-4 border rounded-lg border-gray-200 dark:border-gray-700"
          >
            <div className="flex justify-between mb-4">
              <div className="flex-1">
                <label
                  htmlFor={`questionnaires.${qIndex}.question`}
                  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                >
                  Question {qIndex + 1}
                </label>
                <input
                  type="text"
                  id={`questionnaires.${qIndex}.question`}
                  name={`questionnaires.${qIndex}.question`}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={question.question}
                  className="w-full p-2.5 border border-gray-300 rounded-lg bg-gray-50 dark:bg-gray-700 dark:text-white"
                />
                {formik.touched.questionnaires?.[qIndex]?.question &&
                  formik.errors.questionnaires?.[qIndex]?.question && (
                    <p className="mt-1 text-sm text-red-600">
                      {formik.errors.questionnaires[qIndex]?.question}
                    </p>
                  )}
              </div>

              {formik.values.questionnaires.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeQuestion(qIndex)}
                  className="p-2 ml-4 text-red-500 hover:text-red-700"
                >
                  🗑️
                </button>
              )}
            </div>

            <div className="space-y-4">
              {question.options.map((option, oIndex) => (
                <div
                  key={oIndex}
                  className="grid grid-cols-1 md:grid-cols-4 gap-4 p-3 border rounded dark:border-gray-600"
                >
                  <div>
                    <label
                      htmlFor={`questionnaires.${qIndex}.options.${oIndex}.text`}
                      className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                    >
                      Option {oIndex + 1} Text
                    </label>
                    <input
                      type="text"
                      name={`questionnaires.${qIndex}.options.${oIndex}.text`}
                      value={option.text}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      className="w-full p-2 border border-gray-300 rounded bg-gray-50 dark:bg-gray-700 dark:text-white"
                    />
                    {formik.touched.questionnaires?.[qIndex]?.options?.[oIndex]?.text &&
                      formik.errors.questionnaires?.[qIndex]?.options?.[oIndex]?.text && (
                        <p className="text-sm text-red-600">
                          {formik.errors.questionnaires[qIndex]?.options?.[oIndex]?.text}
                        </p>
                      )}
                  </div>

                  <div>
                    <label
                      htmlFor={`questionnaires.${qIndex}.options.${oIndex}.weightage`}
                      className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                    >
                      Weightage
                    </label>
                    <input
                      type="number"
                      name={`questionnaires.${qIndex}.options.${oIndex}.weightage`}
                      value={option.weightage}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      min="0"
                      max="100"
                      className="w-full p-2 border border-gray-300 rounded bg-gray-50 dark:bg-gray-700 dark:text-white"
                    />
                    {formik.touched.questionnaires?.[qIndex]?.options?.[oIndex]?.weightage &&
                      formik.errors.questionnaires?.[qIndex]?.options?.[oIndex]?.weightage && (
                        <p className="text-sm text-red-600">
                          {formik.errors.questionnaires[qIndex]?.options?.[oIndex]?.weightage}
                        </p>
                      )}
                  </div>

                  <div className="md:col-span-2">
                    <span className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Type</span>
                    <div className="flex space-x-6">
                      {["Safe", "Risk"].map((type) => (
                        <label key={type} className="inline-flex items-center">
                          <input
                            type="checkbox"
                            checked={option.type === type}
                            onChange={() => handleOptionTypeChange(qIndex, oIndex, type as "Safe" | "Risk")}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded dark:bg-gray-700 dark:border-gray-600"
                          />
                          <span className="ml-2 text-sm text-gray-900 dark:text-white">{type}</span>
                        </label>
                      ))}
                    </div>
                    {formik.touched.questionnaires?.[qIndex]?.options?.[oIndex]?.type &&
                      formik.errors.questionnaires?.[qIndex]?.options?.[oIndex]?.type && (
                        <p className="text-sm text-red-600">
                          {formik.errors.questionnaires[qIndex]?.options?.[oIndex]?.type}
                        </p>
                      )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="flex justify-between">
          <button
            type="button"
            onClick={addQuestion}
            className="px-4 py-2 text-white bg-blue-600 rounded hover:bg-blue-700"
          >
            ➕ Add Question
          </button>
          <button
            type="submit"
            className="px-6 py-2 font-semibold text-white bg-green-600 rounded hover:bg-green-700"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}