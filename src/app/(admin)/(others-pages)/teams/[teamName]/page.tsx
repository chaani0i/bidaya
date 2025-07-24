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

  return (
    <div className="p-6 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 pb-4 border-b border-gray-200">
          <div>
            <p className="text-sm font-medium text-gray-500 mb-1">Team Name:</p>
            <h1 className="text-3xl font-bold text-gray-900">
              {team?.name || "Team Details"}
            </h1>
          </div>

          <button
            onClick={openModal}
            className="inline-flex items-center justify-center px-5 py-2.5 border border-gray-300 text-sm font-medium rounded-full text-gray-700 shadow-sm hover:bg-gray-50 hover:text-gray-900 transition-colors duration-200"
          >
            Add New Member
          </button>
        </div>

        {/* Team Description */}
        {team?.description && (
          <p className="text-base text-gray-600 mb-8 leading-relaxed">
            {team.description}
          </p>
        )}

        {/* Members Section */}
        <h2 className="text-xl font-semibold text-gray-800 mb-6">
          Team Members
        </h2>

        {team?.members?.length > 0 ? (
          <div className="overflow-x-auto rounded-lg border border-gray-200">
            <table className="min-w-full table-auto">
              <thead>
                <tr className="bg-gray-100 text-left">
                  <th className="px-6 py-3 text-sm font-semibold text-gray-700">
                    Member Name
                  </th>
                  <th className="px-6 py-3 text-sm font-semibold text-gray-700">
                    Member Email
                  </th>
                  <th className="px-6 py-3 text-sm font-semibold text-gray-700">
                    Member Role
                  </th>
                </tr>
              </thead>
              <tbody>
                {team.members.map((member, index) => (
                  <tr
                    key={index}
                    className="border-t border-gray-200 hover:bg-gray-50"
                  >
                    <td className="px-6 py-3 text-gray-900 text-sm font-medium">
                      {member.firstName}
                    </td>
                    <td className="px-6 py-3 text-gray-600 text-sm">
                      {member.email}
                    </td>
                    <td className="px-6 py-3">
                      <span className="px-3 py-1 text-xs font-semibold text-indigo-700 bg-indigo-100 rounded-full">
                        {member.teamRole}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-600 text-sm mt-4">
            No team members found.
          </p>
        )}
      </div>

      {/* Add Member Modal */}
      <AddMemberModal
        isOpen={isModalOpen}
        closeModal={closeModal}
        teamId={team?.id}
      />
    </div>
  );
}
