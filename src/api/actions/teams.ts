import {
  TeamMember,
  getTeamsAssign,
  getTeamsMember,
  updateQuestionType
} from "../services/teams";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
export const useTeamsMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: TeamMember,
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