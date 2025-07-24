import apiClient from "../client";
import endpoints from "../endpoints";

interface NewTeamValues {
  userId: string;
  name: string;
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
export const AddTeamMember = async (values: NewMemberValues) => {
  const response = await apiClient.post(`${endpoints.TEAMS}${endpoints.MEMBERS}`, {
    data: {
      attributes: values,
    },
  });

  return response;
}; export const getTeamsAssign = async (userId) => {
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

export const getAllNotifications = async (id) => {
  const response = await apiClient.get(`${endpoints.TEAMS}/${id}`);
  return response;
};
export const updateReadNotification = async (id) => {
  const response = await apiClient.put(`${endpoints.TEAMS}/${id}`);
  return response;
};