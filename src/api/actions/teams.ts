import {
  TeamMember,
  assignQuestion,
  getTeamsMember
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

export const useAssignQuestion = () => {

  return useMutation({
    mutationFn: assignQuestion,
  });
};
