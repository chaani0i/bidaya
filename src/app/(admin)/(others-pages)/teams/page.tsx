'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import PageBreadcrumb from '@/components/common/PageBreadCrumb';
import TeamModal from '@/components/common/TeamModal';

export default function TeamsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTeam, setNewTeam] = useState(null);
  const router = useRouter();

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const handleCardClick = () => {
    if (!newTeam) return;
    router.push(`/teams/${newTeam.teamName}?data=${encodeURIComponent(JSON.stringify(newTeam))}`);
  };

  return (
    <div>
      <PageBreadcrumb pageTitle="Teams" />

      <div className="space-y-6">
        <button
          onClick={openModal}
          className="ml-1.5 mt-2 items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200"
        >
          Add New Team
        </button>

        {!newTeam ? (
          <div
            onClick={handleCardClick}
            className="cursor-pointer flex justify-between items-center rounded-lg border border-gray-200 p-5 shadow-md transition hover:shadow-lg dark:border-gray-700 dark:bg-gray-800"
          >
            <div>
            <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
              {newTeam?.teamName}
            </h2>
            <p className="mt-1 text-gray-600 dark:text-gray-300">
              A team that focuses on success and excellence.
            </p>
            </div>
            <button
              onClick={openModal}
              className="ml-1.5 mt-2 items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200"
             >
                Add New Member
            </button>
          </div>
        ) : (
          <div className="text-gray-500 dark:text-gray-400">No team found.</div>
        )}
      </div>

      <TeamModal isOpen={isModalOpen} closeModal={closeModal} setNewTeam={setNewTeam} />
    </div>
  );
}
