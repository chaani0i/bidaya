import AuthContext from "./context";
import authStorage from "./storage";
import { useContext } from "react";

const useAuth = () => {
  const { user, setUser } = useContext(AuthContext);

  const logIn = (data: { [x: string]: string; data: any; }) => {
    setUser(data?.data);
    authStorage.storeToken(data["authToken"]);
  };

  const signUp = (data: { data: { attributes: { [x: string]: string; }; }; }) => {
    setUser(data?.data);
    authStorage.storeToken(data?.data?.attributes["authToken"]);
  };

  const logOut = () => {
    authStorage.removeToken();
    setUser("");
  };

  return { user, logIn, signUp, logOut, setUser };
};


export default useAuth;
