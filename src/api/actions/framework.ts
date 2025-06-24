import {
  getFrameWork,
  selectedUserFrameWork,
  getSelectedUserFrameWork,
  getFrameWorkById,
  postFrameWorkQuestionAndOptionById,
  postFrameWorkPercentage,
  getFrameWorkPercentage,
  getOnBoardingFramework
} from "../services/framework";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";


export const useFrameworkQuery = () => {
  return useQuery({
    queryKey: ["getFrameWork"],
    queryFn: getFrameWork,
  });
};
export const useOnBoardingFramework = () => {
  return useQuery({
    queryKey: ["getOnBoardingFramework"],
    queryFn: getOnBoardingFramework,
    refetchOnWindowFocus: false
  });
};


export const useUserFrameWork = () => {
  return useMutation({
    mutationFn: selectedUserFrameWork,
  });
};

export const useUserFrameworkQuery = (id) => {
  return useQuery({
    queryKey: ["getUserFrameWork"],
    queryFn: () => getSelectedUserFrameWork(id),
  });
};
export const useFrameworkOptionById = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: postFrameWorkQuestionAndOptionById,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['getFrameWorkById'] })
    }

  });
};
export const useFrameworkById = ({ id, userId }) => {
  return useQuery({
    queryKey: ["getFrameWorkById"],
    queryFn: () => getFrameWorkById({ id, userId }),
  });
};

export const useFrameWorkPercentage = () => {
  return useMutation({
    mutationFn: postFrameWorkPercentage,
  });
};

export const useFrameworkPercentageQuery = (userId, frameworkId) =>
  useQuery({
    queryKey: ["framework-percentage", userId, frameworkId],
    queryFn: () => getFrameWorkPercentage(userId, frameworkId)
  });