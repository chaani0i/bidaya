"use client";
import AddMemberModal from "@/components/teams/AddMemberModal";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";


interface Member {
  firstName: string;
  email: string;
  teamRole: string;
}

interface Team {
  id: string;
  name: string;
  description: string;
  members: Member[];
}

export default function TeamDetailPage() {

  const searchParams = useSearchParams();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [team, setTeam] = useState<Team | null>(null);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  useEffect(() => {
    const data = searchParams.get("data");
    if (data) {
      try {
        setTeam(JSON.parse(data));
      } catch (err) {
        console.error("Failed to parse team data", err);
      }
    }
  }, [searchParams]);
  console.log(team)

  return (
    <div className="p-6 bg-white">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
          {team?.name}
        </h1>

        <button
          onClick={openModal}
          className="ml-1.5 mt-2 items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200"
        >
          Add New Member
        </button>

      </div>

      <p className="text-gray-600 dark:text-gray-300 mb-6">{team?.description}</p>

      <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">Team Members</h2>

      {team?.members?.length > 0 ? (
        <ul className="space-y-2">
          {team.members.map((member, index) => (
            <li
              key={index}
              className="rounded border border-gray-200 p-4 dark:border-gray-700 dark:bg-gray-800"
            >
              <p className="font-medium text-gray-900 dark:text-white">{member.firstName}</p>
              <p className="text-sm text-gray-600 dark:text-gray-300">{member.email}</p>
              <span className="text-xs font-semibold text-indigo-500">{member.teamRole}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500 dark:text-gray-400 mt-4">No members found in this team.</p>
      )}
      <AddMemberModal isOpen={isModalOpen} closeModal={closeModal} teamId={team?.id} />
    </div>
  );

}
