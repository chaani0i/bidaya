"use client";

import { EcommerceMetrics } from "@/components/ecommerce/EcommerceMetrics";
import TeamMemberQuestionList from "@/components/dashboard/TeamMemberQuestionList";
import useAuth from "@/auth/useAuth";
import { FC } from "react";

interface UserAttributes {
  isMember?: boolean;
}

interface User {
  attributes?: UserAttributes;
}

const Ecommerce: FC = () => {
  const { user } = useAuth() as { user: User | null };

  return (
    <div className="grid grid-cols-12 gap-4 md:gap-6">
      <div className="col-span-12 space-y-6">
        {!user?.attributes?.isMember ? (
          <EcommerceMetrics />
        ) : (
          <TeamMemberQuestionList />
        )}
      </div>
    </div>
  );
};

export default Ecommerce;
