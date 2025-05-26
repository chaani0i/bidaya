import apiClient from "../client";
import endpoints from "../endpoints";

 
export const getFrameWork = async () => {
  const response = await apiClient.get(endpoints.FRAMEWORK);
  return response;
};