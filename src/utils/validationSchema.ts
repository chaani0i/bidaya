import * as yup from "yup";

export const signUpValidation = yup.object().shape({
  firstName: yup.string().required("First name is required."),
  lastName: yup.string().required("Last name is required."),
  email: yup
    .string()
    .email("Please enter valid email")
    .required("Email address is required."),
  password: yup
    .string()
    .min(8, ({ min }) => `Password must be at least ${min} characters`)
    .required("Password is required."),

  termsAndCondition: yup
    .bool()
    .oneOf([true], "Please Accept Terms & Conditions")
    .default(false),
});

export const loginValidation = yup.object().shape({
  email: yup
    .string()
    .email("Please enter valid email")
    .required("Email address is required."),
  password: yup
    .string()
    .min(8, ({ min }) => `Password must be at least ${min} characters`)
    .required("Password is required."),
});

export const passwordValidation = yup.object().shape({
  email: yup
    .string()
    .email("Please enter valid email")
    .required("Email address is required."),
});
export const onboardingValidation = yup.object().shape({
  company: yup.string().required("Company name is required."),
  address: yup.string().required("Address is required."),
  phoneNumber: yup
    .string()
    .required("Phone number is required.")
    .matches(
      /^\+?[1-9]\d{9,14}$/,
      "Invalid phone number (e.g., +1234567890)."
    ),
});

export const FramWorkValidation = yup.object().shape({
  selectedFrameworks: yup.array()
    .of(yup.string())
    .min(1, "Please select at least one framework"),
});
export const TeamsValidation = yup.object().shape({
  name: yup.string().required("Please enter team member"),
  role: yup.string().required("Please choose or enter role")
})

export const profileValidation = yup.object({
  firstName: yup.string().required("First name is required"),
  lastName: yup.string().required("Last name is required"),
  companyName: yup.string().required("Company name is required"),
  address: yup.string().required("Address is required"),
  phoneNumber: yup.string()
    .matches(/^[0-9]+$/, "Phone number must be digits only")
    .min(7, "Phone number is too short")
    .max(15, "Phone number is too long")
    .required("Phone number is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
});

export const TeamModalValidation = yup.object().shape({
  name: yup.string().required("Team name is required."),
  members: yup.array().of(
    yup.object().shape({
      name: yup.string().required("Member name is required."),
      email: yup
        .string()
        .email("Please enter a valid email.")
        .required("Member email is required."),
      role: yup.string().required("Member Role is required."),
    })
  ).min(1, "At least one member is required."),
});
export const AddMemberValidiation = yup.object().shape({
  members: yup.array().of(
    yup.object().shape({
      name: yup.string().required("Member name is required."),
      email: yup
        .string()
        .email("Please enter a valid email.")
        .required("Member email is required."),
      role: yup.string().required("Member Role is required."),
    })
  ).min(1, "At least one member is required."),
});
export const changePasswordValidation = yup.object().shape({
  currentPassword: yup
    .string()
    .min(8, "Password must be at least 8 characters")
    .required("Current password is required."),
  newPassword: yup
    .string()
    .min(8, "Password must be at least 8 characters")
    .required("New password is required."),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("newPassword")], "Passwords must match")
    .required("Confirm password is required."),
});
