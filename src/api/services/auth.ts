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
export const registerUser = async ({ combined }: { combined: RegisterUserValues }) => {
  console.log("valiess of payload",combined);
  const response = await apiClient.post(endpoints.REGISTER, {
    data: {
      attributes: {
        companyName: combined.company,
        address: combined.address,
        phoneNumber:combined.phoneNumber,
        firstName: combined.firstName,
        lastName: combined.lastName,       
        email: combined.email,
        password: combined.password,
       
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