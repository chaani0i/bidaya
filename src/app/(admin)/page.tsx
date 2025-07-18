"use client";

import { EcommerceMetrics } from "@/components/ecommerce/EcommerceMetrics";
import TeamMemberQuestionList from "@/components/dashboard/TeamMemberQuestionList";


export default function Ecommerce({ role }) {
  const isTeamOwner = role === "teamOwner";

  

  return (
    <div className="grid grid-cols-12 gap-4 md:gap-6">
      <div className="col-span-12 space-y-6">
        {!isTeamOwner ? (
          <EcommerceMetrics />
        ) : (
         <TeamMemberQuestionList/>
        )}
      </div>
    </div>
  );
}
