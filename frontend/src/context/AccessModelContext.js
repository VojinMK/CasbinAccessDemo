import React, { createContext, useEffect, useState } from 'react';
import axios from 'axios';
import { urlAccessmodel } from '../endpointsUrl';

export const AccessModelContext = createContext();

export const AccessModelProvider = ({ children }) => {
  const [accessModel, setAccessModel] = useState(null);

  useEffect(() => {
    axios.get(urlAccessmodel)
      .then(res => setAccessModel(res.data.accessModel))
      .catch(() => setAccessModel('rbac'));
  }, []);

  return (
    <AccessModelContext.Provider value={{ accessModel }}>
      {children}
    </AccessModelContext.Provider>
  );
};