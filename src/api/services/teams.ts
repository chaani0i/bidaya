import apiClient from "../client";
import endpoints from "../endpoints";

interface TeamsMemberValues {
    name: string;
  role: string;
  user:string
  }
export const TeamMember = async (userId,values: TeamsMemberValues) => {
  const payload: TeamsMemberValues = {
    ...values,
    user: userId, 
  };

    const response = await apiClient.post(endpoints.TEAMS, {
      data: {
        attributes: payload,
      },
    });
  
    return response;
};
export const getTeamsMember = async (userId) => {
  
  const response = await apiClient.get(endpoints.TEAMS,{
    params: {
      id: userId
    }
  });
  return response;
};

export const assignQuestion = async (values) => {  
  const response = await apiClient.post(`${endpoints.TEAMS}${endpoints.ASSIGN}`, {
    data: {
        attributes: values,
    },
  });

  return response;
};