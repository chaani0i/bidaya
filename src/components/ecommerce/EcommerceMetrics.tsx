"use client";
import React from "react";
import Badge from "../ui/badge/Badge";
import { useRouter } from "next/navigation";
import { useUserFrameworkQuery,useFrameworkPercentageQuery } from "@/api/actions/framework";
import useAuth from "@/auth/useAuth";
export const EcommerceMetrics = () => {
  const { user } = useAuth();
 const router = useRouter();
  console.log("selected framework", useUserFrameworkQuery);
  const { data } = useUserFrameworkQuery(user?.id);
  console.log("userid???",user?.id);
  const {
    data: percentageData,
    isLoading: isPercentageLoading,
  } = useFrameworkPercentageQuery(
    user?.id,
    data?.data?.map((framework) => framework?.id) || []
  );
  
  
  
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6">
      {/* <!-- Metric Item Start --> */}
      {data?.data?.map((framework) => (
  <div
    key={framework._id}
    className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6"
  >
    <p className="text-gray-800 text-nowrap dark:text-white/90">
      {framework.name}
    </p>

    <div className="flex items-end justify-between mt-5">
      <div>
        <span className="text-sm text-gray-500 text-nowrap dark:text-gray-400">
          Completion Percentage {percentageData?.data?.percentage??0} %
        </span>
        <h4 className="mt-2 font-bold text-gray-800 dark:text-white/90">
          Total Questions {framework?.questionnaires?.length ?? 0}
        </h4>
      </div>
      <Badge color="success">
        <button onClick={()=>router.push(`/questionnaire/${framework._id}`)}>Start</button>
      </Badge>
    </div>
  </div>
))}

      
      {/* <!-- Metric Item End --> */}

      {/* <!-- Metric Item Start --> */}
      {/* <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
        <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
          <BoxIconLine className="text-gray-800 dark:text-white/90" />
        </div>
        <div className="flex items-end justify-between mt-5">
          <div>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Orders
            </span>
            <h4 className="mt-2 font-bold text-gray-800 text-title-sm dark:text-white/90">
              5,359
            </h4>
          </div>

          <Badge color="error">
            <ArrowDownIcon className="text-error-500" />
            9.05%
          </Badge>
        </div>
      </div> */}
      {/* <!-- Metric Item End --> */}
    </div>
  );
};
