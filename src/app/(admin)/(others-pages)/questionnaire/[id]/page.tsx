"use client";

import {
  useFrameworkById,
  useFrameworkOptionById,
} from "@/api/actions/framework";
import { useAssignQuestion, useTeamsQuery } from "@/api/actions/teams";
import useAuth from "@/auth/useAuth";
import Toast from "@/components/common/Toast";
import Button from "@/components/ui/button/Button";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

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
  const { data, isLoading, refetch } = useFrameworkById({
    id,
    userId: user?.id,
  });
  const { data: teamMembers } = useTeamsQuery(user?.id);


  const framework = data?.data?.data;
  const { mutateAsync: submitOptionAsync } = useFrameworkOptionById();

  const { mutateAsync: assignQuestion, isPending } = useAssignQuestion()

  const [selectedMembers, setSelectedMembers] = useState({});

  const handleOptionClick = async ({ opt, q }) => {
    try {
      const response = await submitOptionAsync({
        userFrameworkId: id,
        response: [{ question: q, answer: opt.Id }],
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

  const handleAssignMember = (optionId, memberId, teamId) => {
    setSelectedMembers((prev) => ({
      ...prev,
      [optionId]: { memberId, teamId },
    }));
  };

  const handleSubmitAssignment = async ({
    questionId,
    optionId,
  }: {
    questionId: string;
    optionId: string;
  }) => {
    const selected = selectedMembers[optionId];

    const payload = {
      memberId: selected?.memberId,
      teamId: selected?.teamId,
      questions: [
        {
          userFrameworkId: id,
          questionnaires: [questionId],
          options: [optionId],
        },
      ],
    };
    await assignQuestion(payload)
      .then((response) => {
        if (response?.status === 201) {
          Toast({
            type: "success",
            message: "Question assign successfully!",
          });
          setSelectedMembers([])
        }
      })
      .catch(() => {
        Toast({
          type: "error",
          message: "Something went wrong please try again",
        });
      });
  };
  useEffect(() => {
    const interval = setInterval(() => {
      refetch();
    }, 3000);

    return () => clearInterval(interval);
  }, [refetch]);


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
              const hasAnswered = q?.options?.some((opt) => opt?.answer);
              const hasAssignableRiskAndMemberSelected = q?.options?.some(
                (opt) =>
                  opt?.answer &&
                  opt?.type === "Risk" &&
                  selectedMembers[opt?.Id]
              );

              return (
                <div key={qIndex} className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-700 mb-3">
                    Q{qIndex + 1}: {q.question}
                  </h3>
                  <ul className="space-y-3">
                    {q.options?.map((opt, optIndex) => {
                      const isDisabled =
                        hasAnswered && framework?.attributes?.isSubmitted;

                      return (
                        <li
                          onClick={() => {
                            if (!isDisabled) {
                              handleOptionClick({ opt, q: q.Id });
                            }
                          }}
                          key={optIndex}
                          className={` border p-4 rounded-md transition ${isDisabled
                            ? "bg-gray-100 cursor-not-allowed"
                            : "bg-gray-50 hover:bg-gray-100 cursor-pointer"
                            }`}
                        >
                          <div className="w-full flex justify-between items-center">
                            <div>
                              <p className="font-medium text-gray-800">
                                {opt?.text}
                              </p>

                              {opt?.answer && (
                                <div className="mt-2 space-y-1">
                                  <p className="text-sm text-gray-500">
                                    Type:{" "}
                                    <span
                                      className={`font-semibold ${opt.type === "Risk"
                                        ? "text-red-600"
                                        : "text-green-600"
                                        }`}
                                    >
                                      {opt?.type}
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

                          {opt?.answer && opt.type === "Risk" && (
                            <>
                              {opt?.assignedTo?.firstName ? (
                                <span className="text-sm text-gray-700">
                                  You assigned this question option &quot;<strong>{opt?.text}</strong>&quot; to{" "}
                                  <strong>{opt?.assignedTo?.firstName}</strong>
                                </span>
                              ) : (
                                <select
                                  id={`assign-member-${opt?._Id}`}
                                  className="w-full border rounded px-3 py-2 text-sm text-gray-700"
                                  value={selectedMembers[opt.Id]?.memberId || ""}
                                  onClick={(e) => e.stopPropagation()}
                                  onChange={(e) => {
                                    e.stopPropagation();
                                    const memberId = e.target.value;
                                    const team = teamMembers?.data?.find((team) =>
                                      team.members.some((m) => m?.id === memberId)
                                    );
                                    handleAssignMember(opt.Id, memberId, team?.id);
                                  }}
                                >
                                  <option value="">Select member</option>
                                  {teamMembers?.data?.flatMap((team) =>
                                    team?.members.map((member) => (
                                      <option key={member?.id} value={member?.id}>
                                        {member?.firstName} ({team?.name})
                                      </option>
                                    ))
                                  )}
                                </select>
                              )}
                            </>
                          )}
                        </li>
                      );
                    })}
                  </ul>

                  {hasAssignableRiskAndMemberSelected && (
                    <div className="mt-4 flex justify-end">
                      <Button
                        disabled={isPending}
                        onClick={() => {
                          const optionId = Object.keys(selectedMembers)?.find(
                            (id) => q.options.some((opt) => opt.Id === id && opt?.type === "Risk" && opt?.answer)
                          );

                          if (optionId) {
                            handleSubmitAssignment({
                              questionId: q?.Id,
                              optionId,
                            });
                          }
                        }}

                        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200"
                      >
                        Submit Assignment
                      </Button>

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
