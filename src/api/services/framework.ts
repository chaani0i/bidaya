 
import apiClient from "../client";
import endpoints from "../endpoints";
interface UserFrameWorkValues {
    user: string;
    frameworks: string[];
  }
 
export const getFrameWork = async () => {
  const response = await apiClient.get(endpoints.FRAMEWORK);
  return response;
};
export const getFrameWorkById = async (id) => {
  const response = await apiClient.get(`${endpoints.FRAMEWORK}/${id}`);
  return response;
};
 
export const selectedUserFrameWork = async (values: UserFrameWorkValues) => {
    console.log("this services id",values?.data.attributes.user,"this is sevice frameworkarry",values?.data.attributes.frameworks);
    const response = await apiClient.post(endpoints.USERFRAMEWORK, {
        data: {
          attributes: {
            user: values?.data.attributes.user,
            frameworks: values?.data.attributes.frameworks,
          },
        },
      });
  
    return response;
};

export const getSelectedUserFrameWork = async (id) => {
    const response = await apiClient.get(`${endpoints.USERFRAMEWORK}/${id}`);
    return response;
};
 
export const patchFrameWorkOptionById = async ({id}) => {
  const response = await apiClient.patch(`${endpoints.FRAMEWORK}/${id}`, {
      data: {
        attributes: {
           answer: true
        },
      },
    });

  return response;
};
 
export const postFrameWorkPercentage = async ({ frameworkId, userId }) => {
  console.log("framework,userid:",frameworkId, userId );
  const response = await apiClient.post(`${endpoints.FRAMEWORKERCENT}`, {
    userId: userId,
    frameworkId:frameworkId
    });

  return response;
};
export const getFrameWorkPercentage = async (userId,frameworkId) => {
  console.log("framework id an userid::>",userId,frameworkId);
  const response = await apiClient.get(`${endpoints.FRAMEWORKERCENT}/${userId}/${frameworkId}`);
  return response;
};
