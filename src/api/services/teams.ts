import apiClient from "../client";
import endpoints from "../endpoints";

interface TeamsMemberValues {
  name: string;
  role: string;
  user: string
}
export const TeamMember = async (userId, values: TeamsMemberValues) => {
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

  const response = await apiClient.get(endpoints.TEAMS, {
    params: {
      userId: userId
    }
  });
  return response;
};

export const getTeamsAssign = async (userId) => {
  const response = await apiClient.get(`${endpoints.TEAMS}${endpoints.ASSIGN}`, {
    params: {
      memberId: userId
    }
  });

  return response;
};
export const updateQuestionType = async (values) => {
  const response = await apiClient.patch(`${endpoints.TEAMS}${endpoints.UPDATETYPE}`,
    values,
  );

  return response;
}
