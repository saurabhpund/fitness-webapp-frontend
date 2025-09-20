import React from "react";
import ActivityForm from "./ActivityForm";
import ActivityList from "./ActivityList";
import { Box, Button } from "@mui/material";
import { logout } from "../store/authSlice";

const ActivityPages = () => {
  return (
    <>
      <Box component="section" sx={{ p: 2, border: "1px dashed grey" }}>
        <ActivityForm onActivitiesAdd={() => window.location.reload()} />
        <ActivityList />
        <Button onClick={logout}>Logout</Button>
      </Box>
    </>
  );
};

export default ActivityPages;
