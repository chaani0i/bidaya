/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";

interface AuthContextType {
    user: any;
    setUser: React.Dispatch<React.SetStateAction<any>>;
  }

const AuthContext = React.createContext<AuthContextType | undefined>(undefined);

export default AuthContext;

