import TeamCard from "@/components/common/TeamModal";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import TeamTable from "@/components/teams/TeamTable";
import React from "react";
 

export default function BasicTables() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Teams" />
      <div className="space-y-6">
        <TeamCard title="Team Members">
          <TeamTable />
        </TeamCard>
      </div>
    </div>
  );
}
