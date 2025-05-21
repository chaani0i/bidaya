import {
    loginUser,
    registerUser,
  } from "../services/auth";
  import { useMutation } from "@tanstack/react-query";
  
  export const useRegisterMutation = () => {
    return useMutation({
      mutationFn: registerUser,
    });
  };
  export const useLoginMutation = () => {
    return useMutation({
      mutationFn: loginUser,
    });
  };