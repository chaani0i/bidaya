import { staticData } from '@/utils/constant';
import React, { useState } from 'react'

const TeamMemberQuestionList = () => {
    const [optionsData, setOptionsData] = useState(staticData);

  const handleTypeChange = (qId, optId) => {
    setOptionsData((prevData) => {
      return prevData.map((q) => {
        if (q._id === qId) {
          return {
            ...q,
            options: q.options.map((opt) => {
              if (opt._id === optId) {
                const updatedType = opt.type === "Risk" ? "Safe" : "Risk";
                return {
                  ...opt,
                  type: updatedType
                };
              }
              return opt;
            })
          };
        }
        return q;
      });
    });
  };
  return (
    <>
       <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Question List
            </h2>
            {optionsData.map((q, qIndex) => (
              <div key={q._id} className="mb-6 p-6 border rounded-md shadow-md bg-white">
                <h3 className="text-lg font-semibold text-gray-700 mb-3">
                  Q{qIndex + 1}: {q.question}
                </h3>
                <ul className="space-y-3">
                  {q.options?.map((opt, optIndex) => (
                    <li
                      key={optIndex}
                      className="flex items-center justify-between border p-4 rounded-md bg-gray-50 hover:bg-gray-100 cursor-pointer"
                    >
                      <div className="flex-1">
                        <p className="font-medium text-gray-800">{opt.text}</p>
                        {opt?.answer && (
                          <p className="text-sm text-gray-500">
                            Type:{" "}
                            <span
                              className={`font-semibold ${
                                opt.type === "Risk" ? "text-red-600" : "text-green-600"
                              }`}
                            >
                              {opt.type}
                            </span>
                          </p>
                        )}
                      </div>
                      {opt?.answer && (
                        <span className="text-sm font-semibold text-gray-600">
                          Weightage: {opt.weightage}%
                        </span>
                      )}
                      {opt.type === "Risk" && (
                        <button
                          onClick={() => handleTypeChange(q._id, opt._id)}
                          className="ml-4 p-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
                        >
                          Change Type
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </>
  )
}

export default TeamMemberQuestionList
