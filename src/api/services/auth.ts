import apiClient from "../client";
import endpoints from "../endpoints";

interface RegisterUserValues {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

interface LoginUserValues {
  email: string;
  password: string;
}
export const registerUser = async (values: RegisterUserValues) => {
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