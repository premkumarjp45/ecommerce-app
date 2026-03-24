import { BrowserRouter, Routes, Route } from "react-router-dom"
import Login from "./components/Login"
import Dashboard from "./components/Dashboard"
import Navbar from "./components/Navbar"
import './App.css';
import Profile from "./components/Profile"
import Clothing from "./components/Clothing"
import Footwear from "./components/Footwear"
import Electronics from "./components/Electronics"
import Register from "./components/Register"




function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route exact path="/login" element={<Login />} />
        <Route exact path="/" element={<Dashboard />} />
        <Route exact path="/profile" element={<Profile />} />
        <Route exact path="/clothing" element={<Dashboard />} />
        <Route exact path="/electronics" element={<Dashboard />} />
        <Route exact path="/footwear" element={<Dashboard />} />
        <Route exact path="/register" element={<Register />} />




      </Routes>
    </BrowserRouter>

  );
}

export default App;
