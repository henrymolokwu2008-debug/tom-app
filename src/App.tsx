import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./Dashboard";
import Schedule from "./Schedule";
import Analytics from "./Analytics";

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/create" element={<Dashboard />} />
        <Route path="/dashboard/schedule" element={<Schedule />} />
        <Route path="/dashboard/analytics" element={<Analytics />} />
      </Routes>
    </>
  );
}
