import { useTeamsAssign, useUpdateQuestionType } from '@/api/actions/teams';
import useAuth from '@/auth/useAuth';
import React, { useState } from 'react';
import Toast from '../common/Toast';
import Button from '../ui/button/Button';

const TABLE_HEADERS = [
  { key: 'team', label: 'Team' },
  { key: 'member', label: 'Member' },
  { key: 'framework', label: 'Framework' },
  { key: 'question', label: 'Question' },
  { key: 'option', label: 'Option' },
  { key: 'type', label: 'Type' },
  { key: 'action', label: 'Action' },
];

const TeamMemberQuestionList = () => {
  const { user } = useAuth();
  const { data } = useTeamsAssign(user?.id);
  const { mutateAsync } = useUpdateQuestionType();
  const [loadingId, setLoadingId] = useState(null);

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

  const rows = assignments.flatMap((assignment) =>
    (assignment?.questions || []).map((q) => {
      const member = assignment?.member;
      const teamUser = assignment?.teams?.user;
      const option = q.options?.[0];

      return {
        id: q._id,
        team: assignment?.teams?.name || 'N/A',
        member: member?.firstName || 'Unknown',
        framework: q.framework?.name || 'N/A',
        question: q.questionnaires?.[0]?.question || 'N/A',
        option: option?.text || 'N/A',
        type: option?.type || 'N/A',
        memberId: member?.id,
        receiverId: teamUser?.id,
        frameworkId: q.framework?.id,
        optionId: option?.id,
      };
    })
  );

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Assigned Team Questions
      </h2>

      {rows.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white rounded-lg shadow border border-gray-200">
          <p className="text-gray-500 text-lg mb-2">No questions assigned yet.</p>
          <p className="text-gray-400 text-sm">Check back later when assignments are available.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white shadow-md rounded-lg border border-gray-200">
            <thead className="bg-gray-100 text-gray-700 text-sm sticky top-0 z-10">
              <tr>
                {TABLE_HEADERS.map((header) => (
                  <th key={header.key} className="py-3 px-4 text-left font-medium">
                    {header.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-sm text-gray-700">
              {rows.map((row, idx) => (
                <tr
                  key={row.id}
                  className={`border-t border-gray-200 transition ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                    }`}
                >
                  <td className="py-3 px-4">{row.team}</td>
                  <td className="py-3 px-4">{row.member}</td>
                  <td className="py-3 px-4">{row.framework}</td>
                  <td className="py-3 px-4 max-w-xs truncate" title={row.question}>
                    {row.question}
                  </td>
                  <td className="py-3 px-4">{row.option}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${row.type === 'Risk'
                        ? 'bg-red-100 text-red-600'
                        : 'bg-green-100 text-green-600'
                        }`}
                    >
                      {row.type}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center align-middle">
                    {row.type === 'Risk' ? (
                      <Button
                        onClick={() => handlePrintPayload(row)}
                        disabled={loadingId === row.id}
                        className={`w-[120px] text-sm font-medium rounded-md ${loadingId === row.id
                          ? 'bg-blue-300 text-white cursor-not-allowed'
                          : 'bg-blue-600 hover:bg-blue-700 text-white'
                          }`}
                      >
                        {loadingId === row.id ? 'Updating...' : 'Update Type'}
                      </Button>
                    ) : (
                      <span className="text-gray-500 text-sm">Already updated</span>
                    )}
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TeamMemberQuestionList;
