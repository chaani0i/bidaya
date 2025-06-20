"use client";
import { useParams } from "next/navigation";
import { useFrameworkById, useFrameworkOptionById } from "@/api/actions/framework";
import Toast from "@/components/common/Toast";
import useAuth from "@/auth/useAuth";
// import { useRouter } from "next/navigation";
// import Button from "@/components/ui/button/Button";
const Skeleton = () => (
  <div className="bg-white border border-gray-200 rounded-xl shadow-md p-6 animate-pulse">
    <div className="space-y-4">
      <div className="h-6 bg-gray-300 rounded w-1/2"></div>
      <div className="h-4 bg-gray-300 rounded w-full"></div>
      <div className="h-4 bg-gray-300 rounded w-full"></div>
      <div className="h-4 bg-gray-300 rounded w-3/4"></div>
    </div>
  </div>
);

export default function DashboardPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const { data, isLoading, refetch } = useFrameworkById({ id, userId: user?.id });
  // const router = useRouter();

  const framework = data?.data?.data;
  const { mutateAsync: submitOptionAsync } = useFrameworkOptionById();
  // const { mutateAsync: submitPercentageAsync } = useFrameWorkPercentage();
  //   const submitPercentage = async () => {
  //     await submitPercentageAsync({frameworkId: id, userId:user?.id})
  //       .then(() => {
  //         Toast({
  //           type: "success",
  //           message: "Framework submited successfully!",
  //         });
  //         router.push("/");
  //         refetch()
  //       })
  //       .catch((err) => {
  //     console.log(err);

  //     })
  // }

  const handleOptionClick = async ({ opt, q }) => {

    try {
      const response = await submitOptionAsync({
        userId: user?.id,
        frameworkId: id,
        response: [{ question: q, answer: opt._id }],
      });

      if (response?.status === 200) {
        Toast({
          type: "success",
          message: "Answer submitted successfully!",
        });
        refetch()
      }
    } catch (error) {
      Toast({
        type: "error",
        message:
          error?.response?.data?.error?.[0]?.title ||
          "An unexpected error occurred.",
      });
    }
  };



  return (
    <div>
      <div className="text-gray-900 text-2xl font-semibold pb-4">
        Framework Detail
      </div>

      {isLoading ? (
        <Skeleton />
      ) : (
        <div className="space-y-10">
          <div className="bg-white border border-gray-200 rounded-xl shadow-md p-6 transition hover:shadow-lg">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                {framework?.attributes?.name}
              </h2>
            </div>

            {
              framework?.attributes?.questionnaires?.map((q, qIndex) => {

                const hasAnswered = q.options?.some((opt) => opt.answer);

                return (
                  <div key={qIndex} className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-700 mb-3">
                      Q{qIndex + 1}: {q.question}
                    </h3>
                    <ul className="space-y-3">
                      {q.options?.map((opt, optIndex) => {
                        const isDisabled = hasAnswered && framework?.attributes?.isSubmitted;

                        return (
                          <li
                            onClick={() => {
                              handleOptionClick({ opt, q: q._id });
                            }}
                            key={optIndex}
                            className={`flex justify-between items-center border p-4 rounded-md transition ${isDisabled
                                ? "bg-gray-50  hover:bg-gray-100"
                                : "bg-gray-50 hover:bg-gray-100"
                              }`}
                          >
                            <div>
                              <p className="font-medium text-gray-800">{opt.text}</p>
                              {opt?.answer && (
                                <p className="text-sm text-gray-500">
                                  Type:{" "}
                                  <span
                                    className={`font-semibold ${opt.type === "Risk" ? "text-red-600" : "text-green-600"
                                      }`}
                                  >
                                    {opt.type}
                                  </span>
                                </p>
                              )}
                            </div>
                            {opt?.answer && (
                              <span className="text-sm font-semibold text-gray-600">
                                Weightage: {opt.weightage}%
                              </span>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}

          </div>
        </div>
      )}
      {/* {!(framework?.attributes?.isSubmitted) &&
        <div className="flex justify-end mt-2">
          <Button onClick={submitPercentage}>Submit</Button>
        </div>} */}
    </div>
  );
}