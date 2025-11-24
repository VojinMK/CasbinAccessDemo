import './App.css';
import React, { useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/Login/LoginPage';
import AdminPage from './pages/Admin/AdminPage';
import AboutPage from './pages/About/AboutPage';
import { AuthContext } from './context/AuthContext';
import AbacTestPage from './pages/Abac/AbacTestPage';
import { AccessModelContext } from './context/AccessModelContext';
import UserPage from './pages/User/UserPage';
import ProfilePage from './pages/User/ProfilePage';
import UsersManagment from './pages/Admin/UsersManagment';
import PoliciesManagment from './pages/Admin/PoliciesManagment';
import RolesManagement from './pages/Admin/RolesManagment';

function App() {
  const { accessModel } = useContext(AccessModelContext);
  const { role } = useContext(AuthContext);

  if (accessModel === null) return <p>Loading....</p>
  return (
    <>

      <Routes>
        {accessModel === 'rbac' && (
          <Route path="/" element={<LoginPage />} />
        )}
        <Route path="/noneSection" element={<AboutPage />} />
        {role === 'admin' && (
          <Route path="/adminSection" element={<AdminPage />} />
        )}
        {role === 'user' && (
          <Route path="/userSection" element={<UserPage />} />
        )}
        {role === 'none' && (
          <Route path="/noneSection" element={<AboutPage />} />
        )}
        {accessModel === 'abac' && (
          <Route path="/" element={<AbacTestPage />} />
        )}
        <Route path="*" element={<Navigate to="/" />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/allPolicies" element={<PoliciesManagment />} />
        <Route path="/allUsers" element={<UsersManagment />} />
        <Route path="/allRoles" element={<RolesManagement />} />
      </Routes>
    </>
  );
}

export default App;
