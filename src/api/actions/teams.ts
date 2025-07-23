import {
  AddNewTeam,
  AddTeamMember,
  assignQuestion,
  getAllNotifications,
  getTeamsAssign,
  getTeamsMember,
  updateQuestionType,
  updateReadNotification
} from "../services/teams";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
export const useTeamsMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: AddNewTeam,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getTeamsMember"] });
    },
  });
};

export const useTeamsQuery = (userId) => {
  return useQuery({
    queryKey: ["getTeamsMember"],
    queryFn: () => getTeamsMember(userId),
  });
};

export const useMembersMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: AddTeamMember,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getTeamsMember"] });
    },
  });
}; 
export const useAssignQuestion = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: assignQuestion,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getFrameWorkById"] });
    },
  });
}; 
export const useTeamsAssign = (userId) => {
  return useQuery({
    queryKey: ["getTeamsAssign"],
    queryFn: () => getTeamsAssign(userId),
  });
};
export const useUpdateQuestionType = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateQuestionType,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["updateQuestionType"] });
    },
  });
};

export const useGetAllNotifications = (userId) => {
  return useQuery({
    queryKey: ["getAllNotifications"],
    queryFn: () => getAllNotifications(userId),
  });
};

export const useUpdateNotificationType = () => {

  return useMutation({
    mutationFn: updateReadNotification,
  });
};