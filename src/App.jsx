import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./components/Home";
import ActivityPages from "./components/ActivityPages";
import ActivityDetail from "./components/ActivityDetail";

function App() {
  const token = localStorage.getItem("token")
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/activities" element={<ActivityPages />} />
          <Route path="/activities/:id" element={<ActivityDetail />} />
          <Route path="/" element={token ? <Navigate to="/activities" replace /> : <div>Welcome Please Login</div>} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
