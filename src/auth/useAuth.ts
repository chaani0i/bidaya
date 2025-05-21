import { useContext } from "react";
import AuthContext from "./context";
import authStorage from "./storage";

interface AuthData {
  authToken: string;
  user: User;
}

interface User {
  id: string;
  email: string;
  name?: string;
  // Add other user fields as needed
}

interface SignUpData {
  data: {
    attributes: AuthData;
  };
}


interface AuthContextType {
  user: User | string;
  setUser: (user: User | string) => void;
}

const useAuth = () => {
  const { user, setUser } = useContext(AuthContext)as AuthContextType;

  const logIn = (data: AuthData) => {
    setUser(data.user);
    authStorage.storeToken(data.authToken);
  };

  const signUp = (data: SignUpData) => {
    const auth = data.data.attributes;
    setUser(auth.user);
    authStorage.storeToken(auth.authToken);
  };

  const logOut = () => {
    authStorage.removeToken();
    setUser("");
  };

  return { user, logIn, signUp, logOut, setUser };
};

export default useAuth;
