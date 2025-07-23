import { useTeamsAssign, useUpdateQuestionType } from '@/api/actions/teams';
import useAuth from '@/auth/useAuth';
import React, { useState } from 'react';
import Toast from '../common/Toast';
import Button from '../ui/button/Button';

const TeamMemberQuestionList = () => {
  const { user } = useAuth();
  const { data } = useTeamsAssign(user?.id);
  const { mutateAsync } = useUpdateQuestionType();
  const [loadingId, setLoadingId] = useState(null); // track which button is loading

  const assignments = data?.data || [];

  const handlePrintPayload = async (row) => {
    setLoadingId(row.id);
    const payload = {
      userId: row.receiverId,
      recieverId: row.memberId,
      frameworkId: row.frameworkId,
      optionId: row.optionId,
    };

    await mutateAsync(payload)
      .then((response) => {
        if (response?.status === 200) {
          Toast({ type: 'success', message: 'Update question type successful!' });
        }
      })
      .catch((error) => {
        Toast({
          type: 'error',
          message: error?.response?.data?.error?.[0]?.message || 'Something went wrong',
        });
      })
      .finally(() => {
        setLoadingId(null);
      });
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Assigned Team Questions
      </h2>

      {assignments.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white rounded-lg shadow-sm border border-gray-200">
          <p className="text-gray-500 text-lg mb-2">No questions assigned yet.</p>
          <p className="text-gray-400 text-sm">Check back later when assignments are available.</p>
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
                  className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200 p-5 border border-gray-100 flex flex-col"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{row.member}</h3>
                      <p className="text-sm text-gray-500">Team: {row.team}</p>
                    </div>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${row.type === 'Risk'
                        ? 'bg-red-100 text-red-600'
                        : 'bg-green-100 text-green-600'
                        }`}
                    >
                      {row.type}
                    </span>
                  </div>

                  <div className="text-sm text-gray-700 space-y-1 mb-4">
                    <p><span className="font-medium">Framework:</span> {row.framework}</p>
                    <p><span className="font-medium">Question:</span> {row.question}</p>
                    <p><span className="font-medium">Option:</span> {row.option}</p>
                  </div>

                  {option?.type === "Risk" ? (
                    <Button
                      onClick={() => handlePrintPayload(row)}
                      disabled={loadingId === row.id}
                      className="mt-auto px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200"
                    >
                      {loadingId === row.id ? 'Updating...' : 'Update Question Type'}
                    </Button>
                  ) : (
                    <p className="mt-auto text-sm text-green-600 font-medium">✅ Already Updated</p>
                  )}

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
