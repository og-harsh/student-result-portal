import { BrowserRouter, Routes, Route } from "react-router-dom";



import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Dashboard from "./pages/Dashboard";
import Performance from "./pages/Performance";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Predict from "./pages/Predict";
import PerformanceAnalysis from "./pages/PerformanceAnalysis";
import Logout from "./pages/Logout";

function App() {
  return(
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/dashboard" element={<Dashboard/>} />
        <Route path="/performance" element={<Performance/>} />
        <Route path="/predict" element={<Predict/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/signup" element={<Signup/>} />
        <Route path="/analysis" element={<PerformanceAnalysis/>}/>
        <Route path="/logout" element={<Logout/>}/> {/* 👈 NEW: Added Logout Route */}
      </Routes>
    </BrowserRouter>
  )
}

export default App;