import TeamCard from "@/components/common/TeamModal";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import TeamTable from "@/components/teams/TeamTable";
import { Metadata } from "next";
import React from "react";
 

export const metadata: Metadata = {
  title: "Next.js Basic Table | TailAdmin - Next.js Dashboard Template",
  description:
    "This is Next.js Basic Table  page for TailAdmin  Tailwind CSS Admin Dashboard Template",
  // other metadata
};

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
