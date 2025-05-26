import {
    getFrameWork
  } from "../services/framework";
  import { useQuery} from "@tanstack/react-query";
 

export const useFrameworkQuery = () => {
    return useQuery({
      queryKey: ["getFrameWork"],
      queryFn: getFrameWork,
    });
  };