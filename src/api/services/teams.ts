import apiClient from "../client";
import endpoints from "../endpoints";

interface NewTeamValues {
  userId: string;
  teamName: string;
  members: {
    name: string;
    email: string;
    role: string;
  }[];
}
interface NewMemberValues {
  teamId: string;
  members: {
    name: string;
    email: string;
    role: string;
  }[];
}

export const AddNewTeam = async (values: NewTeamValues) => {  
  const response = await apiClient.post(endpoints.TEAMS, {
    data: {
        attributes: values,
    },
  });

  return response;
};
export const getTeamsMember = async (userId) => {

  const response = await apiClient.get(endpoints.TEAMS, {
    params: {
      userId: userId
    }
  });
  return response;
};

export const AddTeamMember = async (values: NewMemberValues) => {  
  const response = await apiClient.post(`${endpoints.TEAMS}${endpoints.MEMBERS}`, {
    data: {
        attributes: values,
    },
  });

  return response;
};