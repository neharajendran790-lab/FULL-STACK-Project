import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import DonatePage from "./components/DonatePage";
import DonatePage1 from "./components/DonatePage1";
import Receipt from "./pages/Receipt";
import DonationsList from "./pages/DonationsList"; 

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/home" element={<Home />} />
      <Route path="/DonatePage" element={<DonatePage />} />
      <Route path="/DonatePage1" element={<DonatePage1 />} />
      <Route path="/receipt" element={<Receipt />} />
      <Route path="/donations" element={<DonationsList />} />
    </Routes>
  );
}