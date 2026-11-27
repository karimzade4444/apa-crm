import Cookies from "js-cookie";


export const saveToken = (token: string) => {
  return Cookies.set("access-token", token) ?? null;
};

export const deleteToken = () => {
  return Cookies.remove("access-token");
};
