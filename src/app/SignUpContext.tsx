import { createContext, useContext, useState } from "react";

export const SignUpContext = createContext(null);

export const SignUpProvider = ({ children }) => {
  const [signUpData, setSignUpData] = useState(null);

  return (
    <SignUpContext.Provider value={{ signUpData, setSignUpData }}>
      {children}
    </SignUpContext.Provider>
  );
};

export const useSignUp = () => useContext(SignUpContext);
