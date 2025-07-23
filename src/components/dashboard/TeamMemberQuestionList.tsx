import { useTeamsAssign, useUpdateQuestionType } from '@/api/actions/teams';
import useAuth from '@/auth/useAuth';
import React from 'react';
import Toast from '../common/Toast';

const TeamMemberQuestionList = () => {
  const { user } = useAuth();
  const { data } = useTeamsAssign(user?.id);
  const { mutateAsync } = useUpdateQuestionType();
  const assignments = data?.data || [];

  const handlePrintPayload = async (memberId, receiverId, frameworkId, optionId) => {
    const Payload = { userId: memberId, recieverId: receiverId, frameworkId, optionId };
    await mutateAsync(Payload)
      .then((response) => {
        if (response?.status === 200) {
          Toast({
            type: 'success',
            message: 'Update question type successful!',
          });
        }

      }).catch((error) => {
          Toast({
            type: "error",
            message: error?.response?.data?.error?.[0]?.message,
          });
        });
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
        Assigned Team Questions
      </h2>

      {assignments.length === 0 ? (
        <div className="flex items-center justify-center py-16 bg-white rounded-lg shadow-md">
          <p className="text-lg text-gray-500">No questions assigned yet.</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {assignments.flatMap((assignment) =>
            (assignment?.questions || []).map((q) => {
              const member = assignment?.member;
              const teamUser = assignment?.teams?.user;
              const option = q.options?.[0];

              const row = {
                id: q._id,
                member: member?.firstName || 'Unknown',
                team: assignment?.teams?.name || 'N/A',
                framework: q.framework?.name,
                question: q.questionnaires?.[0]?.question,
                option: option?.text,
                type: option?.type,
                memberId: member?.id,
                receiverId: teamUser?.id,
                frameworkId: q.framework?.id,
                optionId: option?.id,
              };

              return (
                <div
                  key={row.id}
                  className="bg-white rounded-lg shadow-md hover:shadow-lg transition p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{row.member}</h3>
                        <p className="text-sm text-gray-500">Team: {row.team}</p>
                      </div>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-semibold ${row.type === 'Risk'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-green-100 text-green-700'
                          }`}
                      >
                        {row.type}
                      </span>
                    </div>

                    <p className="text-sm text-gray-700 mb-1">
                      <span className="font-medium">Framework:</span> {row.framework}
                    </p>
                    <p className="text-sm text-gray-700 mb-1">
                      <span className="font-medium">Question:</span> {row.question}
                    </p>
                    <p className="text-sm text-gray-700 mb-3">
                      <span className="font-medium">Option:</span> {row.option}
                    </p>
                  </div>

                  <button
                    onClick={() =>
                      handlePrintPayload(
                        row.memberId,
                        row.receiverId,
                        row.frameworkId,
                        row.optionId
                      )
                    }
                    className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                  >
                    Update Question Type
                  </button>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};

export default TeamMemberQuestionList;