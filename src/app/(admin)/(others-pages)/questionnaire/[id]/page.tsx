"use client";

import {
  useFrameworkById,
  useFrameworkOptionById,
} from "@/api/actions/framework";
import useAuth from "@/auth/useAuth";
import Toast from "@/components/common/Toast";
import { useParams } from "next/navigation";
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
  const { data, isLoading, refetch } = useFrameworkById({
    id,
    userId: user?.id,
  });

  const framework = data?.data?.data;
  const { mutateAsync: submitOptionAsync } = useFrameworkOptionById();

  const [selectedMembers, setSelectedMembers] = useState({});
  const teamMembers = [
    {
      _id: "68791da1e26aa5d6f55b9d4d",
      user: "64bcb123abc4567890def123",
      name: "Alpha Team",
      members: [
        {
          _id: "6879eb69147b35d5a420af38",
          teamRole: "QA",
          firstName: "Ali Khan",
          companyName: "",
          address: "",
          countryCode: "",
          email: "ali@example.com",
          password:
            "$2a$10$VYeoi2Qf1jLmt/FDfl7edONoO/qVpkeEppwspEyQCB6nqX1Oe8Tiy",
          passwordChangedRequest: false,
          isEmailVerified: false,
          code: "",
          codeCreationTime: "",
          isDeleted: false,
          createdAt: "2025-07-18T06:36:25.727Z",
          updatedAt: "2025-07-18T06:36:25.727Z",
          __v: 0,
          id: "6879eb69147b35d5a420af38",
        },
        {
          _id: "6879f180147b35d5a420af3e",
          teamRole: "developer",
          firstName: "sadam Khan",
          companyName: "",
          address: "",
          countryCode: "",
          email: "sssss@example.com",
          password:
            "$2a$10$vBbdCCBuzTPxdg62oMcQ9uFYTb0Y4JQ.jMIb.5gC1UdqFkTYNtUhW",
          passwordChangedRequest: false,
          isEmailVerified: false,
          code: "",
          codeCreationTime: "",
          isDeleted: false,
          createdAt: "2025-07-18T07:02:24.580Z",
          updatedAt: "2025-07-18T07:02:24.580Z",
          __v: 0,
          id: "6879f180147b35d5a420af3e",
        },
      ],
      createdAt: "2025-07-17T15:58:25.082Z",
      updatedAt: "2025-07-18T07:02:24.582Z",
      __v: 0,
      id: "68791da1e26aa5d6f55b9d4d",
    },
    {
      _id: "6879f1f8147b35d5a420af45",
      user: "64bcb123abc4567890def123",
      name: "Agile Team",
      members: [
        {
          _id: "6879f1f8147b35d5a420af43",
          teamRole: "Developer",
          firstName: "arslan Doe",
          companyName: "",
          address: "",
          countryCode: "",
          email: "arslan@example.com",
          password:
            "$2a$10$g9QEzvUMWe7KXF7x//bj5.iaUea5yi/E83HecP4JSgLlO9eMIWEou",
          passwordChangedRequest: false,
          isEmailVerified: false,
          code: "",
          codeCreationTime: "",
          isDeleted: false,
          createdAt: "2025-07-18T07:04:24.163Z",
          updatedAt: "2025-07-18T07:04:24.163Z",
          __v: 0,
          id: "6879f1f8147b35d5a420af43",
        },
      ],
      createdAt: "2025-07-18T07:04:24.169Z",
      updatedAt: "2025-07-18T07:04:24.169Z",
      __v: 0,
      id: "6879f1f8147b35d5a420af45",
    },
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
      data: {
        attributes: {
          memberId: selected?.memberId,
          teamId: selected?.teamId,
          questions: [
            {
              framework: framework?.id,
              questionnaires: [questionId],
              options: [optionId],
            },
          ],
        },
      },
    };

    console.log("----- payload -----", payload);
  };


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
              const hasAssignableRiskAndMemberSelected = q.options?.some(
                (opt) =>
                  opt?.answer &&
                  opt?.type === "Risk" &&
                  selectedMembers[opt._id]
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
                              handleOptionClick({ opt, q: q._id });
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
                                {opt.text}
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

                          {opt?.answer && opt.type === "Risk" && (
                            <select
                              id={`assign-member-${opt._id}`}
                              className="w-full border rounded px-3 py-2 text-sm text-gray-700"
                              value={selectedMembers[opt._id]?.memberId || ""}
                              onChange={(e) => {
                                const memberId = e.target.value;
                                const team = teamMembers.find((team) =>
                                  team.members.some((m) => m.id === memberId)
                                );
                                handleAssignMember(opt._id, memberId, team?.id);
                              }}
                            >
                              <option value="">Select member</option>
                              {teamMembers?.flatMap((team) =>
                                team.members.map((member) => (
                                  <option key={member.id} value={member.id}>
                                    {member.firstName} ({team.name})
                                  </option>
                                ))
                              )}
                            </select>
                          )}
                        </li>
                      );
                    })}
                  </ul>

                  {hasAssignableRiskAndMemberSelected && (
                    <div className="mt-4 flex justify-end">
                      <button
                        onClick={() => {
                          const answeredRiskOption = q.options?.find(
                            (opt) =>
                              opt?.answer &&
                              opt?.type === "Risk" &&
                              selectedMembers[opt._id]
                          );
                          if (answeredRiskOption) {
                            handleSubmitAssignment({
                              questionId: q._id,
                              optionId: answeredRiskOption._id,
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
