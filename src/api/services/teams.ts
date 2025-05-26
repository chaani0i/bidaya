import apiClient from "../client";
import endpoints from "../endpoints";

interface TeamsMemberValues {
    name: string;
    role: string;
  }
export const TeamMember = async (values: TeamsMemberValues) => {
    const response = await apiClient.post(endpoints.TEAMS, {
      data: {
        attributes: values,
      },
    });
  
    return response;
};
export const getTeamsMember = async () => {
  const response = await apiClient.get(endpoints.TEAMS);
  return response;
};