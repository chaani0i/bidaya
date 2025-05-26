import {
    TeamMember,
    getTeamsMember
  } from "../services/teams";
  import { useMutation ,useQuery, useQueryClient} from "@tanstack/react-query";
export const useTeamsMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: TeamMember,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["getTeamsMember"] });
          },
    });
};

export const useTeamsQuery = () => {
    return useQuery({
      queryKey: ["getTeamsMember"],
      queryFn: getTeamsMember,
    });
  };