import React, { useEffect, useState, useContext } from 'react';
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
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { urlAdmin } from '../../endpointsUrl';

const AdminPage = () => {
  const { username, role } = useContext(AuthContext);
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  const parseData = (data) => {
    return data.map((item) => {
      const parts = item.split(', ');
      return {
        type: parts[0],
        attribute1: parts[1],
        attribute2: parts[2],
        attribute3: parts[3],
      };
    });
  };

  useEffect(() => {
    if (role !== 'admin') {
      alert('Access Denied');
      return;
    }

    const fetchData = async () => {
      try {
        const response = await axios.get(urlAdmin, {
          params: { username }
        });
        const parsedData = parseData(response.data);
        setData(parsedData);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, [username, role]);

  return (
    <Container>
      <Grid container spacing={2} justifyContent="center" marginTop={2}>
        <Grid item>
          <Button variant="contained" color="error" onClick={() => navigate('/')}>
            Logout
          </Button>
        </Grid>
        <Grid item>
          <Button variant="contained" color="primary" onClick={() => navigate('/profile')}>
            Profile
          </Button>
        </Grid>
        <Grid item>
          <Button variant="contained" color="primary" onClick={() => navigate('/noneSection')}>
            About
          </Button>
        </Grid>
        <Grid item>
          <Button variant="contained" color="primary" onClick={() => navigate('/adminSection')}>
            All Data
          </Button>
        </Grid>
        <Grid item>
          <Button variant="contained" color="primary" onClick={() => navigate('/allUsers')}>
            All Users
          </Button>
        </Grid>
        <Grid item>
          <Button variant="contained" color="primary" onClick={() => navigate('/allPolicies')}>
            All Policies
          </Button>
        </Grid>
        <Grid item>
          <Button variant="contained" color="primary" onClick={() => navigate('/allRoles')}>
            All Roles
          </Button>
        </Grid>
      </Grid>

      <TableContainer component={Paper} sx={{ marginTop: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Type</TableCell>
              <TableCell>Attribute1</TableCell>
              <TableCell>Attribute2</TableCell>
              <TableCell>Attribute3</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((item, index) => (
              <TableRow key={index}>
                <TableCell>{item.type}</TableCell>
                <TableCell>{item.attribute1}</TableCell>
                <TableCell>{item.attribute2}</TableCell>
                <TableCell>{item.attribute3}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default AdminPage;
