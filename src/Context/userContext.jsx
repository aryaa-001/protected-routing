import { createContext, useContext, useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

export const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
  const [users, setUsers] = useState(() => {
    return JSON.parse(localStorage.getItem("users")) || [];
  });

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  function authUser(data) {
    const newUser = {
      username: data.username,
      password: data.password,
    };
    localStorage.setItem("authUser", JSON.stringify(newUser));
  }

  return (
    <UserContext.Provider value={{ setUsers, users, authUser }}>
      {children}
    </UserContext.Provider>
  );
};

export function useProtected() {
  return useContext(UserContext);
}
