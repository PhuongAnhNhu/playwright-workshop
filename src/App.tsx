import React from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import { Box, Button, ButtonGroup, Typography } from "@mui/material";
import SmallForm from "./pages/SmallForm";
import FeedbackForm from "./pages/Feedback";

const Navigation = () => {
  const navigate = useNavigate();
  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Formular-Auswahl
      </Typography>
      <ButtonGroup>
        <Button onClick={() => navigate("/kontakt")}>Kontakt</Button>
        <Button onClick={() => navigate("/feedback")}>Feedback</Button>
      </ButtonGroup>
    </Box>
  );
};
export default function App() {
  return (
    <Router>
      <Box sx={{ p: 3 }}>
        <Navigation />
        <Routes>
          <Route path="/kontakt" element={<SmallForm />} />
          <Route path="/feedback" element={<FeedbackForm />} />
          <Route path="*" element={<Typography>Playwright Workshop 08.2025</Typography>} />
        </Routes>
      </Box>
    </Router>
  );
}
