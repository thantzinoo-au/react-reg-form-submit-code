import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SubmitData from "./components/SubmitData"; // Ensure path is correct

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/react-reg-form-submit/" element={<SubmitData />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
