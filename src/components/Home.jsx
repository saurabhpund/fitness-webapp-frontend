import { AccordionDetails, Box, Button } from '@mui/material'
import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from 'react-oauth2-code-pkce'
import { useDispatch, useSelector } from 'react-redux';
import { setCredentials } from '../store/authSlice';
import { Navigate, Route, Routes } from 'react-router-dom';
import ActivityList from './ActivityList';
import ActivityPages from './ActivityPages';
import ActivityDetail from './ActivityDetail';

const Home = () => {
    const {token, tokenData, login, logout, isAuthenticated} = useContext(AuthContext);
    const dispatch = useDispatch();
    const [authReady, setAuthReady] = useState(false);

    useEffect(() => {
        if(token){
            dispatch(setCredentials({token, user: tokenData}))
            setAuthReady(true);
        }
    }, [token, tokenData, dispatch])

return (
  <>
    {!token ? (
      <Button variant="contained" onClick={() => login()}>
        Login
      </Button>
    ) : (
      <Navigate to="/activities" replace />
    )}
  </>
);

}


export default Home;