import React, { useEffect, useState, useContext, useCallback } from 'react';
import { AuthContext } from '../../context/AuthContext';
import axios from 'axios';
import {
  Button,
  Container,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TextField,
  TableRow,
  Paper,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { urlAllRolles, urlAddRole, urlDeleteRole } from '../../endpointsUrl';
import '../Admin/AdminPage.css';

const RolesManagment = () => {
  const { username, role } = useContext(AuthContext);
  const [rolesData, setRolesData] = useState([]);
  const [modalMessage, setModalMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newRole, setNewRole] = useState('');

  const [confirmDeleteModal, setConfirmDeleteModal] = useState(false);
  const [roleToDeletePending, setRoleToDeletePending] = useState('');

  const navigate = useNavigate();

  const parseRolesData = (data) => {
    const splitData = data.split(':');
    if (splitData.length > 1) {
      return splitData[1].split(',').map(role => role.trim());
    }
    return [];
  };

  const fetchRolesData = useCallback(async () => {
    try {
      const response = await axios.get(urlAllRolles, {
        params: { username }
      });

      if (response.data) {
        const parsedRolesData = parseRolesData(response.data);
        setRolesData(parsedRolesData);
      } else {
        console.error('API returned empty or invalid data:', response.data);
      }
    } catch (error) {
      console.error('Error fetching roles data:', error);
    }
  }, [username]);

  useEffect(() => {
    if (role !== 'admin') {
      alert('Access Denied');
      return;
    }
    fetchRolesData();
  }, [role, fetchRolesData]);

  const confirmDelete = (roleName) => {
    setRoleToDeletePending(roleName);
    setConfirmDeleteModal(true);
  };

  const executeDeleteRole = async () => {
    try {
      const response = await axios.delete(urlDeleteRole, {
        params: { username, role: roleToDeletePending }
      });

      setIsError(false);
      setModalMessage(response.data);
      setShowModal(true);
      fetchRolesData();
    } catch (error) {
      const errorMsg = error?.response?.data || 'Error';
      setIsError(true);
      setModalMessage(errorMsg);
      setShowModal(true);
    } finally {
      setConfirmDeleteModal(false);
      setRoleToDeletePending('');
    }
  };

  const handleAddRole = async () => {
    try {

      if (!newRole) {
        alert('You must fill all fields.');
        return;
      }

      const response = await axios.post(urlAddRole, null, {
        params: { username, role: newRole }
      });

      setIsError(false);
      setModalMessage(response.data);
      setShowModal(true);
      setShowAddModal(false);
      setNewRole('');
      fetchRolesData();
    } catch (error) {
      const errorMsg = error?.response?.data || 'Error.';
      setIsError(true);
      setModalMessage(errorMsg);
      setShowModal(true);
    }
  };

  return (
    <Container className="admin-page-container">
      <Grid container spacing={2} justifyContent="center" marginTop={2}>
        <Grid item><Button variant="contained" color="error" onClick={() => navigate('/')}>Logout</Button></Grid>
        <Grid item><Button variant="contained" color="primary" onClick={() => navigate('/profile')}> Profile</Button> </Grid>
        <Grid item><Button variant="contained" onClick={() => navigate('/')}>About</Button></Grid>
        <Grid item><Button variant="contained" onClick={() => navigate('/adminSection')}>All Data</Button></Grid>
        <Grid item><Button variant="contained" onClick={() => navigate('/allUsers')}>All Users</Button></Grid>
        <Grid item><Button variant="contained" onClick={() => navigate('/allPolicies')}>All Policies</Button></Grid>
        <Grid item><Button variant="contained" onClick={() => navigate('/allRoles')}>All Roles</Button></Grid>
        <Grid item><Button variant="contained" color="secondary" sx={{ ml: 1 }} onClick={() => setShowAddModal(true)}>Add Role</Button></Grid>
      </Grid>

      <TableContainer component={Paper} sx={{ marginTop: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Role</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rolesData.map((role, index) => (
              <TableRow key={index}>
                <TableCell>{role}</TableCell>
                <TableCell>
                  <Button variant="contained" color="secondary" onClick={() => confirmDelete(role)}>
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Modal Message */}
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

      {/* Modal DeletRole */}
      {confirmDeleteModal && (
        <div className="modal">
          <div className="modal-content">
            <h4>DELETE ROLE: <span style={{ color: 'red' }}>{roleToDeletePending}</span>?</h4>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '20px', marginTop: '1.5rem' }}>
              <Button variant="contained" color="primary" onClick={executeDeleteRole}>Yes</Button>
              <Button variant="contained" onClick={() => setConfirmDeleteModal(false)}>No</Button>
            </div>
          </div>
        </div>
      )}

      {/* Modal AddRole */}
      {showAddModal && (
        <div className="modal">
          <div className="modal-content">
            <h4>ADD NEW ROLE</h4>
            <TextField
              label="Role name"
              fullWidth
              margin="normal"
              value={newRole}
              onChange={(e) => setNewRole(e.target.value)}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '20px', marginTop: '1.5rem' }}>
              <Button variant="contained" color="primary" onClick={handleAddRole}>Submit</Button>
              <Button variant="contained" onClick={() => { setNewRole(""); setShowAddModal(false); }}>Close</Button>
            </div>
          </div>
        </div>
      )}
    </Container>
  );
};

export default RolesManagment;
