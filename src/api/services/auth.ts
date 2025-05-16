import apiClient from "../client";
import endpoints from "../endpoints";

export const registerUser = async (values: any) => {
  console.log(values);
  const response = await apiClient.post(endpoints.REGISTER, {
    data: {
      attributes: {
        firstName: values.firstName,
        lastName: values.lastName,
       
        email: values.email,
        password: values.password,
        
      },
    },
  });

  return response;
};

export const loginUser = async (values: any) => {
  const response = await apiClient.post(endpoints.AUTH, {
    data: {
      attributes: 
        values,
    },
  });

  return response;
};
export const getProfile = async () => {
  const response = await apiClient.get(endpoints.PROFILE);
  return response;
};
