import React, { useEffect, useState, useContext, useRef, useCallback } from 'react';
import { AuthContext } from '../../context/AuthContext';
import '../Admin/AdminPage.css';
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
  TableRow,
  Paper,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  TextField
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import {
  urlPolicies,
  urlAllRolles,
  urlDeletePolicy,
  urlAddPolicy
} from '../../endpointsUrl';

const PoliciesManagment = () => {
  const { username, role } = useContext(AuthContext);
  const [policyData, setPolicyData] = useState([]);
  const [rolesData, setRolesData] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [policyToDelete, setPolicyToDelete] = useState(null);
  const [isError, setIsError] = useState(false);
  const [modalMessage, setModalMessage] = useState('');

  const navigate = useNavigate();
  const roleRef = useRef('');
  const objectRef = useRef('');
  const actionRef = useRef('');

  const fetchPolicyData = useCallback(async () => {
    try {
      const response = await axios.get(urlPolicies, { params: { username } });
      setPolicyData(response.data);
    } catch (error) {
      console.error('Greška pri dohvatanju politika:', error);
    }
  }, [username]);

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
      const parsedRolesData = parseRolesData(response.data);
      setRolesData(parsedRolesData);
    } catch (error) {
      console.error('Greška pri dohvatanju rola:', error);
    }
  }, [username]);

  useEffect(() => {
    if (role === 'admin') {
      fetchPolicyData();
      fetchRolesData();
    }
  }, [username, role, fetchPolicyData, fetchRolesData]);

  const handleDeletePolicy = async () => {
    if (!policyToDelete) return;

    try {
      const response = await axios.delete(urlDeletePolicy, {
        params: {
          username,
          roleOld: policyToDelete.role,
          objOld: policyToDelete.object,
          actOld: policyToDelete.action
        }
      });

      setIsError(false);
      setModalMessage(response.data);
      setShowModal(true);
      setPolicyToDelete(null);
      fetchPolicyData();
    } catch (error) {
      const errorMsg = error?.response?.data || 'Greška pri brisanju';
      setIsError(true);
      setModalMessage(errorMsg);
      setShowModal(true);
    }
  };

  const handleAddPolicy = async () => {
    const selectedRole = roleRef.current.value;
    const enteredObject = objectRef.current.value;
    const enteredAction = actionRef.current.value;

    if (!selectedRole || !enteredObject || !enteredAction) {
      alert('You must fill all fields.');
      return;
    }
    try {
      const response = await axios.post(urlAddPolicy, null, {
        params: {
          username,
          role: selectedRole,
          newObject: enteredObject,
          newAction: enteredAction
        }
      });

      setIsError(false);
      setModalMessage(response.data);
      setShowModal(true);
      setShowAddModal(false);

      // Clear form
      if (roleRef.current) roleRef.current.value = '';
      if (objectRef.current) objectRef.current.value = '';
      if (actionRef.current) actionRef.current.value = '';

      fetchPolicyData();
    } catch (error) {
      const errorMsg = error?.response?.data || 'Greška pri dodavanju politike';
      setIsError(true);
      setModalMessage(errorMsg);
      setShowModal(true);
    }
  };

  return (
    <Container className="admin-page-container">
      <Grid container spacing={2} justifyContent="center" marginTop={2}>
        <Grid item><Button variant="contained" color="error" onClick={() => navigate('/')}>Logout</Button></Grid>
        <Grid item><Button variant="contained" color="primary" onClick={() => navigate('/profile')}>Profile</Button></Grid>
        <Grid item><Button variant="contained" onClick={() => navigate('/noneSection')}>About</Button></Grid>
        <Grid item><Button variant="contained" onClick={() => navigate('/adminSection')}>All Data</Button></Grid>
        <Grid item><Button variant="contained" onClick={() => navigate('/allUsers')}>All Users</Button></Grid>
        <Grid item><Button variant="contained" onClick={() => navigate('/allPolicies')}>All Policies</Button></Grid>
        <Grid item><Button variant="contained" onClick={() => navigate('/allRoles')}>All Roles</Button></Grid>
        <Grid item><Button variant="contained" color="secondary" sx={{ ml: 1 }} onClick={() => setShowAddModal(true)}>Add Policy</Button></Grid>
      </Grid>

      <TableContainer component={Paper} sx={{ marginTop: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Role</TableCell>
              <TableCell>Endpoint</TableCell>
              <TableCell>Method</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {policyData.map((policy, index) => (
              <TableRow key={index}>
                <TableCell>{policy.role}</TableCell>
                <TableCell>{policy.object}</TableCell>
                <TableCell>{policy.action}</TableCell>
                <TableCell>
                  <Button variant="contained" color="secondary" onClick={() => setPolicyToDelete(policy)}>Delete</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Confirm Delete Modal */}
      {policyToDelete && (
        <div className="modal">
          <div className="modal-content">
            <h4>DELETE POLICY?</h4>
            <p>Role: {policyToDelete.role}, Object: {policyToDelete.object}, Action: {policyToDelete.action}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '20px', marginTop: '1.5rem' }}>
              <Button variant="contained" color="primary" onClick={handleDeletePolicy}>Yes</Button>
              <Button variant="contained" onClick={() => setPolicyToDelete(null)}>No</Button>
            </div>
          </div>
        </div>
      )}

      {/* Add Policy Modal */}
      {showAddModal && (
        <div className="modal">
          <div className="modal-content">
            <h4>ADD NEW POLICY</h4>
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

            <TextField label="Object" fullWidth margin="normal" inputRef={objectRef} />
            <TextField label="Action" fullWidth margin="normal" inputRef={actionRef} />

            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '20px', marginTop: '1.5rem' }}>
              <Button variant="contained" color="primary" onClick={handleAddPolicy}>Submit</Button>
              <Button variant="contained" onClick={() => setShowAddModal(false)}>Close</Button>
            </div>
          </div>
        </div>
      )}

      {/* Result Modal */}
      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <h4 style={{ color: isError ? 'red' : 'green' }}>
              {isError ? 'ERROR' : 'SUCCESSFUL'}
            </h4>
            <p>{modalMessage}</p>
            <Button variant="contained" color="primary" onClick={() => setShowModal(false)}>Close</Button>
          </div>
        </div>
      )}
    </Container>
  );
};

export default PoliciesManagment;
