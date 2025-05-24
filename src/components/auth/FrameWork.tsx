"use client";
 
import Checkbox from "@/components/form/input/Checkbox";
 
 
import Button from "@/components/ui/button/Button";
 
import { FramWorkValidation } from "@/utils/validationSchema";
 
import { useRouter } from "next/navigation";


import { useFormik } from "formik";
 
export default function FrameWork() {


    const router = useRouter();
   
    const {
        handleSubmit,
        values,
        handleChange,
        handleBlur,
        errors,
        touched,

    } = useFormik({
        enableReinitialize: false,
        initialValues: {
            termsAndCondition: false,
        },
        validationSchema: FramWorkValidation,
        onSubmit: async () => {
            // console.log("valuews of signin", values);
            router.push('/');
            // await mutateAsync(values)
            //     .then((response) => {
            //         if (response?.status === 200) {
            //             Toast({
            //                 type: "success",
            //                 message: "Login successful!",
            //             });
            //             logIn(response?.data);
            //             setTimeout(() => {
            //                 router.push('/');
            //             }, 1000);

            //         }
            //     })
            //     .catch(() => {
            //         Toast({
            //             type: "error",
            //             message: "No user found with this email",
            //         });
            //     });
        },
    });
    return (
        <div className="flex flex-col flex-1 lg:w-1/2 w-full">
            <div className="w-full max-w-md sm:pt-10 mx-auto mb-5">
                 
            </div>
            <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
                <div>
                    <div className="mb-5 sm:mb-4">
                        <h1 className="mb-2 font-semibold text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md">
                            Onboarding step 2
                        </h1>
                        {/* <p className="text-sm text-gray-500 dark:text-gray-400">
              Enter your email and password to sign in!
            </p> */}
                    </div>
                    <div>
                        <div className="relative py-3 sm:py-2">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full  border-gray-200 dark:border-gray-800"></div>
                            </div>
                            
                        </div>
                        <form>
                            <div className="space-y-6">
                                <div className="flex items-center gap-3 mb-5">
                                    <Checkbox
                                        id="checkbox"
                                        name="termsAndCondition"
                                        className="w-5 h-5"
                                        value={values.termsAndCondition}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        error={touched.termsAndCondition && errors.termsAndCondition}
                                    />

                                    <p className="inline-block font-normal text-gray-500 dark:text-gray-400 ">
                                        select frame work Nextjs
                                    </p>
                                </div>
                                <div className="flex items-center gap-3 mb-5">
                                    <Checkbox
                                        id="checkbox"
                                        name="termsAndCondition"
                                        className="w-5 h-5"
                                        value={values.termsAndCondition}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        error={touched.termsAndCondition && errors.termsAndCondition}
                                    />

                                    <p className="inline-block font-normal text-gray-500 dark:text-gray-400 ">
                                        select frame work Nextjs
                                    </p>
                                </div>
                                <div className="flex items-center gap-3 mb-5">
                                    <Checkbox
                                        id="checkbox"
                                        name="termsAndCondition"
                                        className="w-5 h-5"
                                        value={values.termsAndCondition}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        error={touched.termsAndCondition && errors.termsAndCondition}
                                    />

                                    <p className="inline-block font-normal text-gray-500 dark:text-gray-400 ">
                                        select frame work Nextjs
                                    </p>
                                </div>


                                <div>
                                    <Button className="w-full" size="sm" onClick={handleSubmit}>
                                        Next
                                    </Button>
                                </div>
                            </div>
                        </form>


                    </div>
                </div>
            </div>
        </div>
    );
}
