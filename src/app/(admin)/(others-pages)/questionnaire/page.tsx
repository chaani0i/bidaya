"use client";
import React from "react";
 
 
import { useFrameworkQuery } from "@/api/actions/framework";
 
const Skeleton = () => (
  <div className="bg-white border border-gray-200 rounded-xl shadow-md p-6 animate-pulse">
    <div className="space-y-4">
      <div className="h-6 bg-gray-300 rounded w-1/2"></div>
      <div className="h-4 bg-gray-300 rounded w-full"></div>
      <div className="h-4 bg-gray-300 rounded w-full"></div>
      <div className="h-4 bg-gray-300 rounded w-3/4"></div>
    </div>
  </div>
);

export default function QuestionnaireForm() {
  const { data ,isLoading} = useFrameworkQuery();

   

  return (
    <div className="p-6 bg-white rounded-lg shadow dark:bg-gray-800">
      <div className="text-gray-900 text-2xl font-semibold pb-4">Framework</div>
      <div className="space-y-10">
        {isLoading
          ? Array(3)
              .fill(0)
              .map((_, index) => <Skeleton key={index} />)
          : data?.data?.data?.map((framework) => {
              return (
                <div
                  key={framework.id}
                  className="bg-white border border-gray-200 rounded-xl shadow-md p-6 transition hover:shadow-lg"
                >
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">
                      {framework?.attributes?.name}
                    </h2>
                    
                  </div>
                  {framework?.attributes?.questionnaires?.map((q, qIndex) => (
                    <div key={qIndex} className="mb-6">
                      <h3 className="text-lg font-semibold text-gray-700 mb-3">
                        Q{qIndex + 1}: {q.question}
                      </h3>
                      <ul className="space-y-3">
                        {q.options?.map((opt, optIndex) => (
                          <li
                            key={optIndex}
                            className="flex justify-between items-center bg-gray-50 border border-gray-200 p-4 rounded-md hover:bg-gray-100 transition"
                          >
                            <div>
                              <p className="font-medium text-gray-800">
                                {opt.text}
                              </p>
                              <p className="text-sm text-gray-500">
                                Type:{" "}
                                <span
                                  className={`font-semibold ${
                                    opt.type === "Risk"
                                      ? "text-red-600"
                                      : "text-green-600"
                                  }`}
                                >
                                  {opt.type}
                                </span>
                              </p>
                            </div>
                            <span className="text-sm font-semibold text-gray-600">
                              Weightage: {opt.weightage}%
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              );
            })}
      </div>
    </div>
  );
}