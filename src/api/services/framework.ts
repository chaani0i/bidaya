 
import apiClient from "../client";
import endpoints from "../endpoints";
export interface UserFrameWorkValues {
  data: {
    attributes: {
      user: string;
      frameworks: string[];
    };
  };
}
 
export const getFrameWork = async () => {
  const response = await apiClient.get(endpoints.FRAMEWORK);
  return response;
};
export const getOnBoardingFramework = async () => {
  const response = await apiClient.get(`${endpoints.FRAMEWORK}/${endpoints.ONBOARDINGLIST}`);
  return response;
};
export const getFrameWorkById = async ({ id, userId }) => {
 
  const response = await apiClient.get(`${endpoints.FRAMEWORK}/${id}`, {
    params: { userId: userId },
  });
  return response;
};

 
export const selectedUserFrameWork = async (values: UserFrameWorkValues) => {
  const response = await apiClient.post(endpoints.USERFRAMEWORK, {
    data: {
      attributes: {
        user: values.data.attributes.user,
        frameworks: values.data.attributes.frameworks,
      },
    },
  });

  return response;
};
export const getSelectedUserFrameWork = async (id) => {
    const response = await apiClient.get(`${endpoints.USERFRAMEWORK}/${id}`);
    return response;
};
export const postFrameWorkPercentage = async ({ frameworkId, userId }) => {
  const response = await apiClient.post(`${endpoints.FRAMEWORKERCENT}`, {
    userId: userId,
    frameworkId:frameworkId
    });

  return response;
};
export const getFrameWorkPercentage = async (userId,frameworkId) => {
   
  const response = await apiClient.get(`${endpoints.FRAMEWORK}/${frameworkId}`);
  return response;
};
export const postFrameWorkQuestionAndOptionById = async (values) => {
  const response = await apiClient.post(`${endpoints.FRAMEWORK}/${values?.frameworkId}`, {  
          values: values,        
    });
  return response;
};