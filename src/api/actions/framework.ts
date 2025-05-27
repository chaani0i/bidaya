import {
    getFrameWork,
    selectedUserFrameWork,
    getSelectedUserFrameWork,
    getFrameWorkById,
    patchFrameWorkOptionById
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
  mutationFn: patchFrameWorkOptionById,
   
});
};
export const useFrameworkById = (id) => {
  return useQuery({
    queryKey: ["getFrameWorkById"],
    queryFn: ()=>getFrameWorkById(id),
  });
};

export const useFrameWorkPercentage  = () => {
  return useMutation({
    mutationFn: selectedUserFrameWork,
  });
};
