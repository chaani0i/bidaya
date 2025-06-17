"use client";
import { useRegisterMutation } from "@/api/actions/auth";
import useAuth from "@/auth/useAuth";
// import Checkbox from "@/components/form/input/Checkbox";
import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import Button from "@/components/ui/button/Button";
 
import { onboardingValidation } from "@/utils/validationSchema";
 
import { useRouter ,useSearchParams} from "next/navigation";

 
import { useFormik } from "formik";
import Toast from "../common/Toast";
import PhoneInput from "../form/group-input/PhoneInput";
export default function Onboarding() {
    const searchParams = useSearchParams();
    const valuesParam = searchParams.get('values');
    let valuesdata = {};
    const countries = [
        { code: "US", label: "+1" },
        { code: "GB", label: "+44" },
        { code: "CA", label: "+1" },
        { code: "AU", label: "+61" },
      ];
    if (valuesParam) {
      try {
          valuesdata = JSON.parse(decodeURIComponent(valuesParam));
           
      } catch (error) {
        console.error('Failed to parse values:', error);
      }
    }
    const router = useRouter();
    const { signUp } = useAuth();
       const { mutateAsync, } = useRegisterMutation();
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
            phoneNumber:""
        },
        validationSchema: onboardingValidation,
        onSubmit: async (values) => {
            
            const combined = {...valuesdata,...values };

            
           
           await mutateAsync({
            combined
      })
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
    return (
        <div className="flex flex-col flex-1 lg:w-1/2 w-full">
             
            <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
                <div>
                    <div className="mb-5 sm:mb-8">
                        <h1 className="mb-2 font-semibold text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md">
                            Onboarding step 1
                        </h1>
                        {/* <p className="text-sm text-gray-500 dark:text-gray-400">
              Enter your email and password to sign in!
            </p> */}
                    </div>
                    <div>
                        <div className="relative py-3 sm:py-5">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full  border-gray-200 dark:border-gray-800"></div>
                            </div>
                            
                        </div>
                        <form>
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
