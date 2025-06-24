"use client";

import { useOnBoardingFramework, useUserFrameWork } from "@/api/actions/framework";
import Button from "@/components/ui/button/Button";
import Checkbox from "@/components/form/input/Checkbox";
import Toast from "../common/Toast";
import useAuth from "@/auth/useAuth";
import { FramWorkValidation } from "@/utils/validationSchema";
import { useFormik } from "formik";
import { useRouter } from "next/navigation";

export default function SelectFrameWork() {
  const router = useRouter();
  const { user } = useAuth();
  const { data } = useOnBoardingFramework();
  const { mutateAsync, isPending } = useUserFrameWork();

  const frameworks = data?.data?.data ?? [];

  const {
    handleSubmit,
    values,
    handleBlur,
    setFieldValue,
    errors,
    touched,
  } = useFormik({
    enableReinitialize: false,
    initialValues: {
      selectedFrameworks: [] as string[],
    },
    validationSchema: FramWorkValidation,
    onSubmit: async () => {
      const payload = {
        data: {
          attributes: {
            user: user?.id,
            frameworks: values.selectedFrameworks,
          },
        },
      };

      try {
        const response = await mutateAsync(payload);
        if (response?.status === 200) {
          Toast({
            type: "success",
            message: "Frameworks saved successfully!",
          });
          router.push("/");
        }
      } catch (error) {
        Toast({
          type: "error",
          message: error?.message || "Something went wrong while saving frameworks",
        });
      }
    },
  });

  const handleFrameworkToggle = (id: string) => {
    const current = values.selectedFrameworks;
    const updated = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];

    setFieldValue("selectedFrameworks", updated);
  };

  return (
    <div className="flex flex-col flex-1 lg:w-1/2 w-full">
      <div className="w-full max-w-md sm:pt-10 mx-auto mb-5" />
      <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
        <div>
          <div className="mb-5 sm:mb-4">
            <h1 className="mb-2 font-semibold text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md">
              Onboarding step 2
            </h1>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="space-y-6">
              {frameworks.length > 0 ? (
                frameworks.map((fw) => (
                  <div className="mb-5" key={fw.id}>
                    <Checkbox
                      id={`framework-${fw.id}`}
                      name="selectedFrameworks"
                      className="w-5 h-5"
                      label={fw?.attributes?.name}
                      value={values.selectedFrameworks.includes(fw.id)}
                      onChange={() => handleFrameworkToggle(fw.id)}
                      onBlur={handleBlur}
                    />
                  </div>
                ))
              ) : (
                <p className="text-gray-500">Loading frameworks...</p>
              )}

              {touched.selectedFrameworks && errors.selectedFrameworks && (
                <p className="text-sm text-red-500">{errors.selectedFrameworks}</p>
              )}

              <div>
                <Button
                  type="submit"
                  size="sm"
                  className="w-full"
                  disabled={isPending}
                >
                  Next
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
