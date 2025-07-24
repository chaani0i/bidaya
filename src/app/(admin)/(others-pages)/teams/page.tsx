'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import TeamModal from '@/components/common/TeamModal';
import { useTeamsQuery } from '@/api/actions/teams';
import useAuth from '@/auth/useAuth';

export default function TeamsPage() {
  const { user } = useAuth();
  const { data } = useTeamsQuery(user?.id);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { push } = useRouter();

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const handleCardClick = (team) => {
    push(`/teams/${team?.teamName}?data=${encodeURIComponent(JSON.stringify(team))}`);
  };

  const teams = [...(data?.data || [])];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Teams</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            View and manage your teams.
          </p>
        </div>
                <button
          onClick={openModal}
          className="ml-1.5 mt-2 items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200"
        >
          Add New Team
        </button>
      </div>

      {teams.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {teams.map((team, index) => (
            <div
              key={team.id || index}
              onClick={() => handleCardClick(team)}
              className="cursor-pointer rounded-lg border border-gray-200 p-5 shadow-sm transition hover:shadow-md dark:border-gray-700 bg-white dark:bg-gray-800"
            >
              <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
                {team?.name}
              </h2>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                {team?.description || 'A team that focuses on success and excellence.'}
              </p>
              <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
                👥 {team?.members?.length || 0} {team?.members?.length === 1 ? 'member' : 'members'}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-gray-500 dark:text-gray-400 text-center mt-10">No teams found.</div>
      )}

      <TeamModal isOpen={isModalOpen} closeModal={closeModal} />
    </div>
  );
}
