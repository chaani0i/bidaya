import {
    getFrameWork,
    selectedUserFrameWork,
    getSelectedUserFrameWork,
    getFrameWorkById,
    postFrameWorkQuestionAndOptionById,
    postFrameWorkPercentage,
    getFrameWorkPercentage
  } from "../services/framework";
  import { useMutation, useQuery} from "@tanstack/react-query";
 

export const useFrameworkQuery = () => {
    return useQuery({
      queryKey: ["getFrameWork"],
      queryFn: getFrameWork,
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
      queryFn: ()=>getSelectedUserFrameWork(id),
    });
};
export const useFrameworkOptionById = () => {
return useMutation({
  mutationFn: postFrameWorkQuestionAndOptionById,
   
});
};
export const useFrameworkById = ({ id, userId }) => {
  return useQuery({
    queryKey: ["getFrameWorkById"],
    queryFn: () => getFrameWorkById({ id, userId }),
  });
};

export const useFrameWorkPercentage  = () => {
  return useMutation({
    mutationFn: postFrameWorkPercentage,
  });
};

export const useFrameworkPercentageQuery = (userId, frameworkId) =>
  useQuery({
    queryKey: ["framework-percentage", userId, frameworkId],
    queryFn: () => getFrameWorkPercentage(userId, frameworkId)
  });