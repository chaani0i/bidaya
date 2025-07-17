"use client";
import { useParams } from "next/navigation";
import { useFrameworkById, useFrameworkOptionById, useFrameWorkPercentage } from "@/api/actions/framework";
import Toast from "@/components/common/Toast";
import useAuth from "@/auth/useAuth";
import { useState } from "react";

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

export default function DashboardPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const { data, isLoading, refetch } = useFrameworkById({ id, userId: user?.id });
  const { mutateAsync: submitPercentageAsync } = useFrameWorkPercentage();


  const framework = data?.data?.data;
  const { mutateAsync: submitOptionAsync } = useFrameworkOptionById();

  const [selectedMembers, setSelectedMembers] = useState({});
  const teamMembers = [
    { id: "member1", name: "John Doe", email: "john@example.com", role: "Member" },
    { id: "member2", name: "Jane Smith", email: "jane@example.com", role: "Admin" },
    { id: "member3", name: "Alice Wonderland", email: "alice@example.com", role: "Member" },
  ];

  const handleOptionClick = async ({ opt, q }) => {
    try {
      const response = await submitOptionAsync({
        userId: user?.id,
        frameworkId: id,
        response: [{ question: q, answer: opt._id }],
      });

      if (response?.status === 200) {
        Toast({
          type: "success",
          message: "Answer submitted successfully!",
        });
        refetch();
      }
    } catch (error) {
      Toast({
        type: "error",
        message:
          error?.response?.data?.error?.[0]?.title ||
          "An unexpected error occurred.",
      });
    }
  };

  const handleAssignMember = (optionId, memberId) => {
    setSelectedMembers(prev => ({
      ...prev,
      [optionId]: memberId
    }));
  };
  
  const handleSubmitAssignment = async ({ questionId, optionId, selectedMemberId }) => {
    const payload = {
      frameworkId:framework?.id,
      questionId: questionId,
      optionId: optionId,
      assignedMemberId: selectedMemberId,
    };
      await submitPercentageAsync({payload})
      
        .then(() => {
          Toast({
            type: "success",
            message: "Framework submited successfully!",
          });
    console.log("Submitting Assignment Payload:", payload);

          refetch()
        })
        .catch((err) => {
      console.log(err);

      })
  }

  return (
    <div>
      <div className="text-gray-900 text-2xl font-semibold pb-4">
        Framework Detail
      </div>

      {isLoading ? (
        <Skeleton />
      ) : (
        <div className="space-y-10">
          <div className="bg-white border border-gray-200 rounded-xl shadow-md p-6 transition hover:shadow-lg">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                {framework?.attributes?.name}
              </h2>
            </div>

            {framework?.attributes?.questionnaires?.map((q, qIndex) => {
              const hasAnswered = q.options?.some((opt) => opt.answer);
              const hasAssignableRiskAndMemberSelected = q.options?.some(opt =>
                opt?.answer && opt?.type === "Risk" && selectedMembers[opt._id]
              );

              return (
                <div key={qIndex} className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-700 mb-3">
                    Q{qIndex + 1}: {q.question}
                  </h3>
                  <ul className="space-y-3">
                    {q.options?.map((opt, optIndex) => {
                      const isDisabled = hasAnswered && framework?.attributes?.isSubmitted;

                      return (
                        <li
                          onClick={() => {
                            if (!isDisabled) {
                              handleOptionClick({ opt, q: q._id });
                            }
                          }}
                          key={optIndex}
                          className={` border p-4 rounded-md transition ${
                            isDisabled
                              ? "bg-gray-100 cursor-not-allowed" 
                              : "bg-gray-50 hover:bg-gray-100 cursor-pointer" 
                          }`}
                        >
                          <div className="w-full flex justify-between items-center">
                            <div>
                              <p className="font-medium text-gray-800">{opt.text}</p>

                              {opt?.answer && (
                                <div className="mt-2 space-y-1">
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
                                </div>
                              )}
                            </div>

                            {opt?.answer && (
                              <span className="text-sm font-semibold text-gray-600 whitespace-nowrap">
                                Weightage: {opt?.weightage}%
                              </span>
                            )}
                          </div>

                          {opt?.type === "Risk" && opt?.answer && (
                            <div className="mt-2">
                              <label htmlFor={`assign-member-${opt._id}`} className="text-sm text-gray-600 block mb-1">
                                Assign to team member:
                              </label>
                              <select
                                id={`assign-member-${opt._id}`}
                                className="w-full border rounded px-3 py-2 text-sm text-gray-700"
                                value={selectedMembers[opt._id] || ""} 
                                onChange={(e) => handleAssignMember(opt._id, e.target.value)}
                              >
                                <option value="">Select member</option>
                                {teamMembers?.map((member) => (
                                  <option key={member.id} value={member.id}>
                                    {member.name} ({member.role})
                                  </option>
                                ))}
                              </select>
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>

                  {hasAssignableRiskAndMemberSelected && (
                    <div className="mt-4 flex justify-end">
                      <button
                        onClick={() => {
                          const answeredRiskOption = q.options?.find(opt =>
                            opt?.answer && opt?.type === "Risk" && selectedMembers[opt._id]
                          );
                          if (answeredRiskOption) {
                            handleSubmitAssignment({
                              questionId: q._id,
                              optionId: answeredRiskOption._id,
                              selectedMemberId: selectedMembers[answeredRiskOption._id],
                            });
                          }
                        }}
                        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200"
                      >
                        Submit Assignment
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}