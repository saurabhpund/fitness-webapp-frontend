import { Card, CardContent, Grid, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getActivities } from "../service/api";

const ActivityList = () => {
  const [activities, setActivities] = useState([]);
  const navigate = useNavigate();

  const fetchActivities = async () => {
    try {
      const response = await getActivities();
      setActivities([...response.data]);
    //   console.log(response.data)
    } catch (error) {console.log(error)}
  };

  useEffect(() => {
    fetchActivities(); 
  }, [])

  return (
    <>
    <h1>Activity List</h1>
    <hr />
    {
        activities.length == 0 ? <div> Loading... </div> :
      <Grid container spacing={2}>
        {activities?.map((elem, i) => {
          return <Grid
            item
            key={i}
            spacing={{ xs: 2, md: 3 }}
            columns={{ xs: 4, sm: 8, md: 12 }}
          >
            <Card sx={{cursor: "pointer"}} onClick={() => navigate(`/activities/${elem?.id}`)}>
                <CardContent>
                    <Typography variant="h6">Type: {elem?.type}</Typography>
                    <Typography variant="h6">Duration: {elem?.duration} min</Typography>
                    <Typography variant="h6">Calories Burned: {elem?.caloriesBurned}</Typography>
                </CardContent>
            </Card>
          </Grid>;
        })}
      </Grid>
    }
    </>
  );
};

export default ActivityList;
