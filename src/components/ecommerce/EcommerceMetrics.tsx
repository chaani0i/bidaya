"use client";
import React from "react";
 
import { useRouter } from "next/navigation";
import { useUserFrameworkQuery} from "@/api/actions/framework";
import useAuth from "@/auth/useAuth";
import Button from "../ui/button/Button";
export const EcommerceMetrics = () => {
  const { user } = useAuth();
 const router = useRouter();
  
  const { data } = useUserFrameworkQuery(user?.id);
  
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6">
     
      {data?.data?.map((framework) => (
  <div
    key={framework._id}
    className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6"
  >
    <p className="text-gray-800 dark:text-white/90">
      {framework.name}
          </p>
          <span className="text-sm text-gray-500 text-nowrap dark:text-gray-400">
          Completion Percentage {framework?.percentage?.toFixed(2)} %
        </span>

    <div className="flex items-end justify-between mt-5">
      <div>
        
        <h4 className="mt-2 font-bold text-gray-800 dark:text-white/90">
          Total Questions {framework?.questionnaires?.length ?? 0}
        </h4>
      </div>
       
        <Button  onClick={()=>router.push(`/questionnaire/${framework.userFrameworkId}`)}>Start</Button>
      
    </div>
  </div>
))}
    </div>
  );
};
