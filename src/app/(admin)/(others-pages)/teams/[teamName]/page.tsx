"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";


interface Member {
  name: string;
  email: string;
  role: string;
}

interface Team {
  teamName: string;
  description: string;
  members: Member[];
}

export default function TeamDetailPage() {

  const searchParams = useSearchParams();
  const [team, setTeam] = useState<Team | null>(null);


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

  if (!team) return <div>Loading team data...</div>;

 return (
  <div className="p-6">
    <div className="flex items-center justify-between gap-4">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
        {team.teamName}
      </h1>
      
    </div>

    <p className="mt-2 text-gray-600 dark:text-gray-300">{team.description}</p>

    <h2 className="mt-6 text-xl font-semibold">Team Members</h2>
    <ul className="mt-2 space-y-2">
      {team.members.map((member, index) => (
        <li
          key={index}
          className="rounded border border-gray-200 p-4 dark:border-gray-700 dark:bg-gray-800"
        >
          <p className="font-medium text-gray-900 dark:text-white">{member.name}</p>
          <p className="text-sm text-gray-600 dark:text-gray-300">{member.email}</p>
          <span className="text-xs font-semibold text-indigo-500">{member.role}</span>
        </li>
      ))}
    </ul>
  </div>
);
}
