import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Nav/Navbar";
import Landing from "./Pages/LandingPage";
import Login from "./Pages/Login";
import Register from "./Pages/Register/Register";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
         <Route path="/register" element={<Register />} />
      </Routes>
    </Router>
  );
}

export default App;
