import React, { useEffect, useState, useContext, useRef, useCallback } from 'react';
import {
  Button, Container, Grid, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Select, MenuItem, InputLabel, FormControl,
  TextField
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import { urlAllUsers, urlAddUser, urlDeleteUser, urlChangeRole, urlAllRolles } from '../../endpointsUrl';
import '../Admin/AdminPage.css';

const UsersManagment = () => {
  const { username, role } = useContext(AuthContext);
  const [userData, setUserData] = useState([]);
  const [rolesData, setRolesData] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const roleRef = useRef();
  const newUserRef = useRef();
  const navigate = useNavigate();

  const fetchUserData = useCallback(async () => {
    try {
      const response = await axios.get(urlAllUsers, { params: { username } });
      setUserData(response.data);
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  }, [username]);

  const parseRolesData = (data) => {
    const splitData = data.split(':');
    return splitData.length > 1 ? splitData[1].split(',').map(r => r.trim()) : [];
  };

  const fetchRolesData = useCallback(async () => {
    try {
      const response = await axios.get(urlAllRolles, {
        params: { username }
      });
      setRolesData(parseRolesData(response.data));
    } catch (error) {
      console.error('Error fetching roles:', error);
    }
  }, [username]);

  useEffect(() => {
    if (role === 'admin') {
      fetchUserData();
      fetchRolesData();
    }
  }, [role, fetchUserData, fetchRolesData]);

  const showModalMessage = (message, isErrorMessage = false) => {
    setModalMessage(message);
    setIsError(isErrorMessage);
    setShowModal(true);
  };

  const handleAddUser = async () => {
    const newUsername = newUserRef.current.value;
    const selectedRole = roleRef.current.value;

    if (!newUsername || !selectedRole) {
      alert('You must fill all fields.');
      return;
    }

    try {
      const response = await axios.post(urlAddUser, null, {
        params: { username, newUser: newUsername, role: selectedRole }
      });
      setShowAddModal(false);
      fetchUserData();
      showModalMessage(response.data);
    } catch (error) {
      console.error('Error adding user:', error);
      const errorMsg = error?.response?.data || 'Error.'
      showModalMessage(errorMsg, true);
    }
  };

  const handleDeleteUserConfirmed = async () => {
    try {
      const response = await axios.delete(urlDeleteUser, {
        params: {
          username,
          name: selectedUser.username
        }
      });
      setShowDeleteModal(false);
      setSelectedUser(null);
      fetchUserData();
      showModalMessage(response.data);
    } catch (error) {
      console.error('Error deleting user:', error);
      const errorMsg = error?.response?.data || 'Error.'
      showModalMessage(errorMsg, true);
    }
  };

  const handleOpenDeleteModal = (user) => {
    setSelectedUser(user);
    setShowDeleteModal(true);
  };

  const handleOpenUpdateModal = (user) => {
    setSelectedUser(user);
    setShowUpdateModal(true);
  };

  const handleUpdateUserRole = async () => {
    const newRole = roleRef.current.value;
    try {
      const response = await axios.put(urlChangeRole, null, {
        params: {
          username,
          user: selectedUser.username,
          newRole
        }
      });
      setShowUpdateModal(false);
      setSelectedUser(null);
      fetchUserData();
      showModalMessage(response.data);
    } catch (error) {
      console.error('Error updating role:', error);
      const errorMsg = error?.response?.data || 'Error.'
      showModalMessage(errorMsg, true);
    }
  };

  return (
    <Container>
      <Grid container spacing={2} justifyContent="center" marginTop={2}>
        <Grid item><Button variant="contained" color="error" onClick={() => navigate('/')}>Logout</Button></Grid>
        <Grid item><Button variant="contained" color="primary" onClick={() => navigate('/profile')}> Profile</Button> </Grid>
        <Grid item><Button variant="contained" onClick={() => navigate('/noneSection')}>About</Button></Grid>
        <Grid item><Button variant="contained" onClick={() => navigate('/adminSection')}>All Data</Button></Grid>
        <Grid item><Button variant="contained" onClick={() => navigate('/allUsers')}>All Users</Button></Grid>
        <Grid item><Button variant="contained" onClick={() => navigate('/allPolicies')}>All Policies</Button></Grid>
        <Grid item><Button variant="contained" onClick={() => navigate('/allRoles')}>All Roles</Button></Grid>
        <Grid item><Button variant="contained" color="secondary" sx={{ ml: 1 }} onClick={() => setShowAddModal(true)}>Add User</Button></Grid>
      </Grid>

      <TableContainer component={Paper} sx={{ marginTop: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>User</TableCell>
              <TableCell>Role</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {userData.map((user, index) => (
              <TableRow key={index}>
                <TableCell>{user.username}</TableCell>
                <TableCell>{user.role}</TableCell>
                <TableCell>
                  <Button variant="contained" color="primary" onClick={() => handleOpenUpdateModal(user)}>Change Role</Button>
                  <Button variant="contained" color="secondary" sx={{ ml: 1 }} onClick={() => handleOpenDeleteModal(user)}>Delete</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Add User Modal */}
      {showAddModal && (
        <div className="modal">
          <div className="modal-content">
            <h4>ADD NEW USER</h4>
            <TextField label="Username" fullWidth margin="normal" inputRef={newUserRef} />
            <FormControl fullWidth margin="normal">
              <InputLabel id="role-select-label">Role</InputLabel>
              <Select
                labelId="role-select-label"
                id="role-select"
                inputRef={roleRef}
                defaultValue=""
                label="Role"
              >
                {rolesData.map((role, index) => (
                  <MenuItem key={index} value={role}>
                    {role}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '20px', marginTop: '1.5rem' }}>
              <Button variant="contained" color="primary" onClick={handleAddUser}>Submit</Button>
              <Button variant="contained" onClick={() => { setShowAddModal(false); }}>Close</Button>
            </div>
          </div>
        </div>
      )}

      {/* Update Role Modal */}
      {showUpdateModal && (
        <div className="modal">
          <div className="modal-content">
            <h4>CHANGE ROLE FOR: <span className='roleName-changeRole'>{selectedUser?.username}</span></h4>
            <FormControl fullWidth margin="normal">
              <InputLabel id="role-select-label">Role</InputLabel>
              <Select
                labelId="role-select-label"
                id="role-select"
                inputRef={roleRef}
                defaultValue={selectedUser?.role || ''}
                label="Role"
              >
                {rolesData.map((r, i) => (
                  <MenuItem key={i} value={r}>
                    {r}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '20px', marginTop: '1.5rem' }}>
              <Button variant="contained" color="primary" onClick={handleUpdateUserRole}>Submit</Button>
              <Button variant="contained" onClick={() => setShowUpdateModal(false)}>Close</Button>
            </div>
          </div>
        </div>
      )}

      {/* DeleteUser Modal */}
      {showDeleteModal && (
        <div className="modal">
          <div className="modal-content">
            <h4>
              DELETE USER: <span style={{ color: 'red' }}>{selectedUser?.username}</span>?
            </h4>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '20px', marginTop: '1.5rem' }}>
              <Button variant="contained" color="primary" onClick={handleDeleteUserConfirmed}>Yes</Button>
              <Button variant="contained" onClick={() => setShowDeleteModal(false)}>No</Button>
            </div>
          </div>
        </div>
      )}

      {/* Modal message */}
      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <h4 style={{ color: isError ? 'red' : 'green' }}>
              {isError ? 'ERROR' : 'SUCCESSFUL'}
            </h4>
            <p>{modalMessage}</p>
            <Button variant="contained" onClick={() => setShowModal(false)}>Close</Button>
          </div>
        </div>
      )}
    </Container>
  );
};

export default UsersManagment;
