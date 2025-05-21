const key = "authToken";

const storeToken = (authToken: string) => localStorage.setItem(key, authToken);

const getToken = () => localStorage?.getItem(key);

const removeToken = () => localStorage?.removeItem(key);

// eslint-disable-next-line import/no-anonymous-default-export
export default {
  getToken,
  removeToken,
  storeToken,
};
