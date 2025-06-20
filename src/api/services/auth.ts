import apiClient from "../client";
import endpoints from "../endpoints";

interface RegisterUserValues {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  company: string,
  address: string,
  phoneNumber:string
}

interface LoginUserValues {
  email: string;
  password: string;
}
export const registerUser = async ({ combinedValues }: { combinedValues: RegisterUserValues }) => {
  const response = await apiClient.post(endpoints.REGISTER, {
    data: {
      attributes: {
        companyName: combinedValues.company,
        address: combinedValues.address,
        phoneNumber:combinedValues.phoneNumber,
        firstName: combinedValues.firstName,
        lastName: combinedValues.lastName,       
        email: combinedValues.email,
        password: combinedValues.password,
       
      },
    },
  });

  return response;
};

export const loginUser = async (values: LoginUserValues) => {
  const response = await apiClient.post(endpoints.AUTH, {
    data: {
      attributes: values,
    },
  });

  return response;
};

export const getProfile = async () => {
  const response = await apiClient.get(endpoints.PROFILE);
  return response;
};

export const postFramework = async (values: string) => {
  const response = await apiClient.post(endpoints.FRAMEWORK, {
    data: {
      attributes: values  
    },
  });

  return response;
};