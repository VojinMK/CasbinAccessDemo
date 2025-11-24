import React, { createContext, useState } from 'react';
import axios from 'axios';
import { urlGetUserRole } from '../endpointsUrl';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [role, setRole] = useState(null);
  const [username, setUsername] = useState(null);

  const login = async (usernameInput) => {
    try {
      const response = await axios.get(urlGetUserRole, {
        params: { username: usernameInput }
      });

      const roleOfUser = response.data;

      if (!roleOfUser || roleOfUser === "null") {
        setRole(null);
        setUsername(null);
        return null;
      }

      setRole(roleOfUser); // npr. "admin" ili "user"
      setUsername(usernameInput);
      return roleOfUser;

    } catch (error) {
      console.error("Greška prilikom logovanja:", error);
      setRole(null);
      setUsername(null);
      return null;
    }
  };

  return (
    <AuthContext.Provider value={{ role, username, login }}>
      {children}
    </AuthContext.Provider>
  );
};
