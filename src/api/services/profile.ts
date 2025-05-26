import apiClient from "../client";
import endpoints from "../endpoints";

export const getProfileData = async () => {
  return await apiClient.get(`${endpoints.PROFILE}`);
};

export const personalInformation = async (data) => {
  return await apiClient.put(`${endpoints.PROFILE}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};
