"use client";
import { useRegisterMutation } from "@/api/actions/auth";
import useAuth from "@/auth/useAuth";
// import Checkbox from "@/components/form/input/Checkbox";
import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import Button from "@/components/ui/button/Button";

import { onboardingValidation } from "@/utils/validationSchema";

import { useRouter } from "next/navigation";


import { useFormik } from "formik";
import Toast from "../common/Toast";
import PhoneInput from "../form/group-input/PhoneInput";
import { useSignUp } from "@/app/SignUpContext";
import { useEffect } from "react";
export default function Onboarding() {

    const countries = [
        { code: "US", label: "+1" },
        { code: "GB", label: "+44" },
        { code: "CA", label: "+1" },
        { code: "AU", label: "+61" },
    ];

    const router = useRouter();
    const { signUpData } = useSignUp();

    const { signUp } = useAuth();
    const { mutateAsync, isPending } = useRegisterMutation();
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
            company: "",
            address: "",
            phoneNumber: ""
        },
        validationSchema: onboardingValidation,
        onSubmit: async (values) => {


            const combinedValues = {
                ...signUpData,
                ...values,
            };

            await mutateAsync({ combinedValues })
                .then((response) => {

                    if (response?.status === 201) {
                        Toast({
                            type: "success",
                            message: "Registration successful!",
                        });

                        signUp(response?.data);
                        router.push('/framework');

                    }
                })
                .catch((error) => {

                    Toast({
                        type: "error",
                        message:
                            error?.response?.data?.message ||
                            error?.response?.data?.error?.[0]?.title,
                    });
                });
        },
    });
    useEffect(() => {
        if (!signUpData) {
            router.push("/signup");
        }
    }, [signUpData, router]);
    return (
        <div className="flex flex-col flex-1 lg:w-1/2 w-full">

            <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
                <div>
                    <div className="mb-5 sm:mb-8">
                        <h1 className="mb-2 font-semibold text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md">
                            Onboarding step 1
                        </h1>

                    </div>
                    <div>
                        <div className="relative py-3 sm:py-5">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full  border-gray-200 dark:border-gray-800"></div>
                            </div>

                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="space-y-6">
                                <div>
                                    <Label>
                                        Company <span className="text-error-500">*</span>{" "}
                                    </Label>
                                    <Input
                                        placeholder="Enter your company name"
                                        name="company"
                                        type="text"
                                        id="company"
                                        onBlur={handleBlur}
                                        onChange={handleChange}
                                        value={values?.company}
                                        error={touched?.company && errors?.company}


                                    />
                                </div>
                                <div>
                                    <Label>
                                        Address <span className="text-error-500">*</span>{" "}
                                    </Label>

                                    <Input
                                        placeholder="Enter your address"
                                        name="address"
                                        type="text"
                                        id="address"
                                        onBlur={handleBlur}
                                        onChange={handleChange}

                                        value={values?.address}
                                        error={touched?.address && errors?.address}

                                    />


                                </div>
                                <div>
                                    <Label>
                                        Phone Number <span className="text-error-500">*</span>{" "}
                                    </Label>

                                    <PhoneInput
                                        selectPosition="start"
                                        countries={countries}
                                        placeholder="+1 (555) 000-0000"
                                        name="phoneNumber"
                                        id="phoneNumber"
                                        onBlur={handleBlur}
                                        onChange={handleChange}
                                        value={values?.phoneNumber}
                                        error={touched?.phoneNumber && errors?.phoneNumber}
                                    />


                                </div>

                                <div>
                                    <Button disabled={isPending} type="submit" className="w-full" size="sm">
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
