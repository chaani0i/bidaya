import { getProfileData, personalInformation } from "../services/profile";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useProfileData = () => {
  return useQuery({
    queryKey: ["getProfileData"],
    queryFn: getProfileData,
    refetchOnWindowFocus: false,
  });
};

export const usePersonalInformation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: personalInformation,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getProfileData"] });
    },
  });
};
